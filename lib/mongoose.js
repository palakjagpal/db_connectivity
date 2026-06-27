import mongoose from "mongoose";

const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDb connected successfully with NEXT.JS")
    }catch(err){
        console.log(err);
        console.log("Error in MongoDb connection with NEXT.JS")
    }
}

export default connectDB;