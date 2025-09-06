"use client"
import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import Image from 'next/image';
import { Carousel } from 'react-responsive-carousel';
const heroImages=[
  {
    imgUrl:'https://m.media-amazon.com/images/I/3186KxBIR3L._SY445_SX342_QL70_FMwebp_.jpg',alt:'iphone'
  },{
    imgUrl:'https://m.media-amazon.com/images/I/41yniWLSDvL._SX300_SY300_QL70_FMwebp_.jpg',
    alt:'macbook'
  },{
    imgUrl:'https://m.media-amazon.com/images/I/411eIKap+4L._SY300_SX300_.jpg',
    alt:'onePlus'
  },{
    
    imgUrl:'https://m.media-amazon.com/images/I/71-d7XDbhIL._SX679_.jpg',
    alt:'samsung'
  }
]
const HeroCarousel = () => {
  return (
    <div className='bg-neutral-800'>
<Carousel showThumbs={false} autoPlay infiniteLoop interval={2000} showArrows={false} showStatus={false}>
  {heroImages.map((image,index)=>(
    <Image
  src={image.imgUrl}
  alt={image.alt}
  width={600}
  height={400}
  className="object-cover"
/>

  ))}
</Carousel>
</div>
  )
}

export default HeroCarousel