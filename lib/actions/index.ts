
'use server'
import { revalidatePath } from "next/cache";
import { sendEmail } from "./../nodemailer/index";
import { scrapeAmazonProduct } from "../scraper";
import { connectToDb } from "../mongoose";
import Product from "../models/product.model";
import { getAveragePrice, getHighestPrice, getLowestPrice } from "../utils";
import { generateEmailBody } from './../nodemailer/index';
export async function scrapeAndStoreProduct(productUrl:string){
  if(!productUrl) return;
  try{
    await connectToDb();
   const scrapedProduct=await scrapeAmazonProduct(productUrl);
   if(!scrapedProduct) return;
   let product=scrapedProduct;
   const existingProduct=await Product.findOne({url:scrapedProduct.url});
   if(existingProduct){
    const updatedPriceHistory:any=[...existingProduct.priceHistory,{price:scrapedProduct.currentPrice}]
    product={...scrapedProduct,priceHistory:updatedPriceHistory,
    lowestPrice:getLowestPrice(updatedPriceHistory),
    highestPrice:getHighestPrice(updatedPriceHistory),
    averagePrice:getAveragePrice(updatedPriceHistory)
    }
   }
   const newProduct=await Product.findOneAndUpdate({
    url:scrapedProduct.url},
    product,
    
    {upsert:true,new:true}
   );

  revalidatePath(`/products/${newProduct._id}`);
  }catch(error:any){
  console.error("Scraping error:", error.response?.status, error.response?.data || error.message);
 throw new Error(`Failed to create/update product: ${error.message}`)
  }
}
export async function  getProductById(productId:string){
 try{
  connectToDb();
  const product=await Product.findOne({_id:productId});
  if(!product) return null;
   return product;
 }catch(error){
   console.log(error)
 }
}

export async function  getAllProducts(){
 try{
  connectToDb();
  const products=await Product.find();
  if(!products) return null;
   return products; 
 }catch(error){
   console.log(error)
 }
}


export async function  getSimilarProducts(productId:string){
 try{
  connectToDb();
  const currentProduct=await Product.findById(productId);
  if(!currentProduct) return null;
   const similarProducts=await Product.find({_id:{$ne:productId}}).limit(3)
   return similarProducts
 }catch(error){
   console.log(error)
 }
}

export async function addUserEmailToProduct(productId: string, userEmail: string) {
  try {
    await connectToDb();

    if (!userEmail || !userEmail.trim()) {
      throw new Error("Email is required");
    }

    const product = await Product.findById(productId);
    if (!product) return;

    const userExists = product.users.some((user: any) => user.email === userEmail);

    if (!userExists) {
      product.users.push({ email: userEmail.trim() });
      await product.save();

      const emailContent = await generateEmailBody(product, "WELCOME");
      await sendEmail(emailContent, [userEmail]);
    }
  } catch (error) {
    console.log(error);
  }
}
