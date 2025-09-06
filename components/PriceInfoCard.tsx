import React, { ReactElement } from 'react'
interface props{
title:string,
iconSrc:React.ReactNode,
value:string
}
const PriceInfoCard = ({title,iconSrc,value}:props) => {
  return (
    <div className={`border-l-neutral-500 bg-white text-black rounded-md py-2 px-4`}>
      <p className='text-base text-black-100'>{title}</p>
     <div className='flex gap-1'
     >
      <p className='mt-1 flex gap-1'>{iconSrc} {value}</p>
     </div>
    </div>
  )
}

export default PriceInfoCard