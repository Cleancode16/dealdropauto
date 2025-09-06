import React from 'react'
import Image from 'next/image'
import { MoveRight } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import HeroCarousel from '@/components/HeroCarousel';
import { getAllProducts } from '@/lib/actions';
import ProductCard from '@/components/ProductCard';
const page = async () => {
  const allProducts=await getAllProducts();

  return (
    <>
    <section className='px-6  md:px-20 py-24'>
      <div className='flex max-xl:flex-col gap-16'>
        <div className='flex flex-col justify-center'>
       <p className="text-lg flex items-center mb-2 text-blue-400">
        Smart Shopping Starts Here :<MoveRight className='ml-2'/>
       </p>
       <h1 className='text-7xl'>
        Unleash the Power of <span className='text-blue-400 font-semibold'>
       DealDrop
        </span>
       </h1>
       <p className='mt-6'>
        Powerful, self-serve product and growth analytics to help you convert, engage, and retain more.
       </p>
     <SearchBar/>
        </div>
        <HeroCarousel/>
      </div>
      </section>
      <section className='mt-8 mb-6 ml-20'>
        <h1 className='font-bold ml-3 text-2xl'>Trending</h1> 
        <div className="flex flex-wrap gap-x-8 gap-y-16 text-white">
          {allProducts?.map((product)=>(
            <ProductCard key={product._id} product={product}/>
          ))}
        </div>
        </section></>
  )
}

export default page