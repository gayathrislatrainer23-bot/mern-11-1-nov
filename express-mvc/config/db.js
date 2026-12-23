import mongoose from "mongoose";

const connectDB = async ()=>{
    try{

        await mongoose.connect('mongodb://localhost:27017/expressMVCDB')
         console.log('mongodb connected')
    }catch(err){
//  console.log(err)
console.error(err.message)
    }
}

export default connectDB;