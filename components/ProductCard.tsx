import { Product } from '@/types'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
interface props{
  prodcut:Product
}
const ProductCard = ({ product }:props) => {
  return (
    <Link href={`/products/${product._id}`} className='block w-[400px] bg-neutral-500 rounded-md mt-2'>
    <div className='flex relative flex-1 flex-col gap-5 p-4 rounded-md  mt-4'>
      <Image src={product.image} alt={product.title} width={450} height={300} className='rounded-md'/>
    </div>
    <div className='flex flex-col gap-3 '>
  <h6 className='text-secondary text-lg leading-6  ml-4'>{product.title}</h6>
  <div className='flex justify-between'>
    <p className='text-black opacity-50 text-lg capitalize ml-3'>{product.category}</p>
    <p className='mr-4'>
      <span>{product?.currency}</span>
      <span>{product?.currentPrice}</span>
    </p>

  </div>
    </div>
    </Link>
  )
}

export default ProductCard