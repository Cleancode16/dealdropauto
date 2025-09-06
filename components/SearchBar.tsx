"use client"
import React, { FormEvent, useState } from 'react'
import  {scrapeAndStoreProduct} from '../lib/actions'
const isValidAmazonProductUrl=(url:string)=>{
try{
  const parsedURL=new URL(url);
  const hostname=parsedURL.hostname;
  if(hostname.includes('amazon.com')||hostname.includes('amazon.')||hostname.endsWith('amazon')){
    return true
  }
  return false;
}catch(e){
return false;
}
}
const SearchBar = () => {
 const [searchPrompt,setSearchPrompt]=useState('')
 const [isLoading,setIsLoading]=useState(false);
  const handleSubmit=async (event:React.FormEvent<HTMLFormElement>)=>{
   event.preventDefault();
   const isValidLink=isValidAmazonProductUrl(searchPrompt);
   if(!isValidLink){
   return alert('Please Provide a valid Amazon Link');
   }

   try{
    setIsLoading(true);
    //scrape the product 
    const product=await scrapeAndStoreProduct(searchPrompt);

   }catch(error){
     console.log(error)
   }finally{
    setIsLoading(false) 
   }

  }
  return (
    <form className='flex flex-wrap gap-4 mt-12' onSubmit={handleSubmit}>
    <input type='text' 
    value={searchPrompt}
    onChange={(e)=>setSearchPrompt(e.target.value)}
    placeholder='Enter Product Link' className='bg-white text-neutral-800 py-1 px-2 rounded-md'/>
    <button type='submit' className='bg-blue-400 px-2 py-1 rounded-md' disabled={searchPrompt===''}>
      {isLoading?'Searching':'Search'}
    </button>
    </form>
  )
}

export default SearchBar