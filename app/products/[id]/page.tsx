import { getProductById, getSimilarProducts } from "@/lib/actions";
import { redirect } from "next/navigation";
import Image from "next/image";
import React from "react";
import { Handbag } from "lucide-react";
import Link from "next/link";
import {
  Heart,
  Share2,
  Bookmark,
  Star,
  MessageSquareMore,
  Tags,
  ChartBarIncreasing,
  ArrowBigUp,
  ArrowBigDown,
} from "lucide-react";

import PriceInfoCard from "@/components/PriceInfoCard";
import ProductCard from "@/components/ProductCard";
import Modal from "@/components/Modal";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // ✅ Await params
  const { id } = await params;

  // Fetch product details
  const productDetails = await getProductById(id);
  if (!productDetails) redirect("/");

  // Fetch similar products
  const similarProducts = await getSimilarProducts(id);

  return (
    <div className="flex xl:flex-row mt-10 gap-28 flex-col">
      {/* Product Image */}
      <div className="ml-12">
        <Image
          src={productDetails.image}
          width={580}
          height={400}
          alt={productDetails.title}
          className="mx-auto rounded-md"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col md:ml-2 ml-12">
        {/* Title & Buttons */}
        <div className="flex justify-between items-start gap-5 flex-wrap pb-6">
          <div className="flex flex-col gap-3">
            <p className="mr-16 font-semibold text-[28px]">
              {productDetails.title}
            </p>
            <Link
              href={productDetails.url}
              target="_blank"
              className="text-base text-white opacity-50"
            >
              Visit Product
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <p className="flex gap-2 items-center">
              <Heart size={40} className="text-red-300" fill="currentColor" />
              {productDetails.reviewsCount}
            </p>
            <Bookmark size={40} />
            <Share2 size={40} />
          </div>
        </div>

        {/* Price Info */}
        <div className="flex flex-col gap-2">
          <p className="text-[34px] text-secondary font-bold">
            {productDetails.currency}
            {productDetails.currentPrice}
          </p>
          <div className="flex gap-4 items-center">
            <p className="text-[21px] text-secondary opacity-50 line-through">
              {productDetails.currency}
              {productDetails.originalPrice}
            </p>
            <p className="flex gap-2 text-sm text-orange-300">
              <Star /> {productDetails.stars}
            </p>
            <p className="flex gap-2 text-sm text-blue-300">
              <MessageSquareMore /> {productDetails.reviewsCount}
            </p>
          </div>
          <div className="text-sm opacity-50">
            <span>93%</span> of Buyers have recommended this Product.
          </div>
        </div>

        {/* PriceInfoCards */}
        <div className="flex flex-col gap-5 my-7">
          <div className="flex gap-5 flex-wrap">
            <PriceInfoCard
              title="Current Price"
              iconSrc={
                <Tags size={32} className="text-neutral-600" fill="currentColor" />
              }
              value={`${productDetails.currency} ${Number(productDetails.currentPrice)}`}
            />
            <PriceInfoCard
              title="Average Price"
              iconSrc={
                <ChartBarIncreasing
                  size={32}
                  className="text-blue-300"
                  fill="currentColor"
                />
              }
              value={`${productDetails.currency} ${Number(productDetails.averagePrice)}`}
            />
            <PriceInfoCard
              title="Highest Price"
              iconSrc={
                <ArrowBigUp
                  size={32}
                  className="text-green-400"
                  fill="currentColor"
                />
              }
              value={`${productDetails.currency} ${Number(productDetails.highestPrice)}`}
            />
            <PriceInfoCard
              title="Lowest Price"
              iconSrc={
                <ArrowBigDown
                  size={32}
                  className="text-red-300"
                  fill="currentColor"
                />
              }
              value={`${productDetails.currency} ${Number(productDetails.lowestPrice)}`}
            />
          </div>
          <Modal productId={id} />
        </div>

        {/* Buy Now Button */}
        <div className="flex flex-row">
          <button className="bg-white text-black py-1 px-2 rounded-md">
            <Link href={productDetails.url} target="_blank">
              <p className="flex items-center gap-2 font-semibold">
                Buy now <Handbag />
              </p>
            </Link>
          </button>
        </div>

        {/* Similar Products */}
        {similarProducts && similarProducts.length > 0 && (
          <div className="flex flex-wrap py-14 gap-2 w-full text-white">
            <p>Similar Products</p>
            <div className="flex flex-wrap gap-10 mt-7 w-full">
              {similarProducts.map((product) => (
                <ProductCard key={product._id.toString()} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
