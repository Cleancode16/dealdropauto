import mongoose from 'mongoose';
let isConnected=false;
export const connectToDb=async()=>{
mongoose.set('strictQuery',true);
if(!process.env.MONGODB_URI) return console.log('MONGODB_URI is not defined');
if(isConnected) return console.log('using existing databse connection');
try{
  await mongoose.connect(process.env.MONGODB_URI).then(()=>{console.log('mongodb Connected successufully')}).catch((e)=>{
    console.log('error',e);
  })
  isConnected=true;
  
}catch(error){
  console.log(error)
}
}