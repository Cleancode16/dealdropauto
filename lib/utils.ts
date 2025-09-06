import { PriceHistoryItem, Product } from "@/types";
import { Notification } from "./nodemailer";
import { THRESHOLD_PERCENTAGE } from "./nodemailer";
export function extractPrice(...elements: any): number | null {
  for (const element of elements) {
    if (!element.length) continue; // skip empty selectors
    const priceText = element.first().text().trim();
    if (priceText) {
      const cleaned = priceText.replace(/,/g, '').replace(/[^\d.]/g, '');
      const price = parseFloat(cleaned);
      if (!isNaN(price)) return price;
    }
  }
  return null;
}

export function extractCurrency(element:any){
  const currencyText=element.text().trim().slice(0,1);
  return currencyText?currencyText:''
}

export function getHighestPrice(priceList: PriceHistoryItem[]) {
  let highestPrice = priceList[0];

  for (let i = 0; i < priceList.length; i++) {
    if (priceList[i].price > highestPrice.price) {
      highestPrice = priceList[i];
    }
  }

  return highestPrice.price;
}

export function getLowestPrice(priceList: PriceHistoryItem[]) {
  let lowestPrice = priceList[0];

  for (let i = 0; i < priceList.length; i++) {
    if (priceList[i].price < lowestPrice.price) {
      lowestPrice = priceList[i];
    }
  }

  return lowestPrice.price;
}

export function getAveragePrice(priceList: PriceHistoryItem[]) {
  const sumOfPrices = priceList.reduce((acc, curr) => acc + curr.price, 0);
  const averagePrice = sumOfPrices / priceList.length || 0;

  return averagePrice;
}

export const getEmailNotifType = (
  scrapedProduct: Product,
  currentProduct: Product
) => {
  const lowestPrice = getLowestPrice(currentProduct.priceHistory);

  if (scrapedProduct.currentPrice < lowestPrice) {
    return Notification.LOWEST_PRICE as keyof typeof Notification;
  }
  if (!scrapedProduct.isOutOfStock && currentProduct.isOutOfStock) {
    return Notification.CHANGE_OF_STOCK as keyof typeof Notification;
  }
  if (scrapedProduct.discountRate >= THRESHOLD_PERCENTAGE) {
    return Notification.THRESHOLD_MET as keyof typeof Notification;
  }

  return null;
};
