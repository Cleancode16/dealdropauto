"use server"

import axios from 'axios';
import * as cheerio from 'cheerio';
import { extractPrice ,extractCurrency} from '../utils';

export async function scrapeAmazonProduct(url: string) {
  if (!url) return;

  const username = String(process.env.BRIGHT_DATA_USERNAME);
  const password = String(process.env.BRIGHT_DATA_PASSWORD);
  const port = 33335;
  const session_id = (1000000 * Math.random()) | 0;

  const proxyUrl = `http://${username}-session-${session_id}:${password}@brd.superproxy.io:${port}`;

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
    'Referer': 'https://www.amazon.in/',
  };

  try {
    const response = await axios.get(url, {
      proxy: false, // Important: set to false when using proxy via URL
      httpsAgent: new (require('https').Agent)({ rejectUnauthorized: false }),
      headers,
      url: proxyUrl, // BrightData residential proxy
      timeout: 15000,
    });

    const html = response.data;

    // Check if Amazon blocked us
    if (html.includes("captcha") || html.includes("Enter the characters you see")) {
      throw new Error("Blocked by Amazon, try a new session or IP");
    }

    const $ = cheerio.load(html);
    const title = $('#productTitle').text().trim();
    const currentPrice = extractPrice(
      $('.priceToPay span.a-price-whole'),
      $('.a-size-base.a-color-price'),
      $('.a-button-selected .a-color-base'),$('.a-price .a-text-price')
    );

    const originalPrice = extractPrice(
      $('#priceblock_ourprice'),
      $('.a-price.a-text-price span.a-offscreen'),
      $('#listPrice'),
      $('#priceblock_dealprice'),
      $('.a-size-base.a-color-price')
    );
    const outOfStock=$('availability span').text().trim().toLowerCase()==='currently unavailable'
    const images=$('#imgBlkFront').attr('data-a-dynamic-image')||$('#landingImage').attr('data-a-dynamic-image')||'{}';
    const imageUrls=Object.keys(JSON.parse(images));
    const currency=extractCurrency($('.a-price-symbol'));
    const element = $('.savingsPercentage').first();
let discountRate = 0; // default if element not found or invalid

if (element.length) {
  const text = element.text().trim();             // remove spaces
  const numberText = text.replace(/[^0-9.]/g, ''); // remove everything except digits and dot
  discountRate = numberText ? parseFloat(numberText) : 0;
}



    console.log({title,currentPrice,outOfStock,imageUrls,currency,discountRate});
    const data={
      url,
      currency:currency||'$',
      image:imageUrls[0],
      title,
      currentPrice:Number(currentPrice),
      originalPrice:Number(originalPrice)||Number(currentPrice),
      discountRate:Number(discountRate),
      category:'category',
      reviewsCount:100,
      stars:4.5,
      isOutOfStock:outOfStock,
      lowestPrice:Number(currentPrice)||Number(originalPrice),
      highestPrice:Number(originalPrice)||Number(currentPrice),
      averagePrice:Number(currentPrice)||Number(originalPrice)
    }  
    return data;

  } catch (error: any) {
    console.error("Amazon scraping error:", error.message || error);
    throw error;
  }
}
