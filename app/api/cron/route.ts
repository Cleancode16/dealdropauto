import { NextResponse } from "next/server";
import {
  getLowestPrice,
  getHighestPrice,
  getAveragePrice,
  getEmailNotifType,
} from "@/lib/utils";
import { connectToDb } from "@/lib/mongoose";
import Product from "@/lib/models/product.model";
import { scrapeAmazonProduct } from "@/lib/scraper";
import { generateEmailBody, sendEmail } from "@/lib/nodemailer";

export const maxDuration = 300; // This function can run for a maximum of 300 seconds
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    await connectToDb();

    const products = await Product.find({});
    if (!products) throw new Error("No product fetched");

    // ======================== 1 SCRAPE LATEST PRODUCT DETAILS & UPDATE DB
    const updatedProducts = await Promise.all(
      products.map(async (currentProduct) => {
        // Scrape product
        const scrapedProduct = await scrapeAmazonProduct(currentProduct.url);
        if (!scrapedProduct) return;

        const updatedPriceHistory = [
          ...currentProduct.priceHistory,
          {
            price: scrapedProduct.currentPrice,
            date: new Date(),
          },
        ];

        // ✅ Ensure required fields are included
        const product = {
          url: scrapedProduct.url,
          currency: scrapedProduct.currency,
          image: scrapedProduct.image,
          title: scrapedProduct.title,
          currentPrice: scrapedProduct.currentPrice,
          originalPrice: scrapedProduct.originalPrice,
          discountRate: scrapedProduct.discountRate,
          category: scrapedProduct.category,
          reviewsCount: scrapedProduct.reviewsCount,
          stars: scrapedProduct.stars,
          isOutOfStock: scrapedProduct.isOutOfStock, // ✅ keep description
          priceHistory: updatedPriceHistory, // ✅ required
          lowestPrice: getLowestPrice(updatedPriceHistory),
          highestPrice: getHighestPrice(updatedPriceHistory),
          averagePrice: getAveragePrice(updatedPriceHistory),
        };

        // Update Products in DB
        const updatedProduct = await Product.findOneAndUpdate(
          { url: product.url },
          product,
          { new: true } // ✅ return updated doc
        );

        // ======================== 2 CHECK EACH PRODUCT'S STATUS & SEND EMAIL ACCORDINGLY
        const emailNotifType = getEmailNotifType(scrapedProduct, currentProduct);

        if (emailNotifType && updatedProduct?.users.length > 0) {
          const productInfo = {
            title: updatedProduct.title,
            url: updatedProduct.url,
          };

          // Construct emailContent
          const emailContent = await generateEmailBody(
            productInfo,
            emailNotifType
          );

          // Get array of user emails
          const userEmails = updatedProduct.users.map((user: any) => user.email);

          // Send email notification
          await sendEmail(emailContent, userEmails);
        }

        return updatedProduct;
      })
    );

    return NextResponse.json({
      message: "Ok",
      data: updatedProducts,
    });
  } catch (error: any) {
    throw new Error(`Failed to get all products: ${error.message}`);
  }
}
