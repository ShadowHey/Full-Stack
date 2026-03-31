import mongoose from "mongoose";

export const connectDB = async() => {
    try{
        const conn = await mongoose.connect("mongodb://admin:password@localhost:27017/TotalDat?authSource=admin");
        console.log(`MongoDB connected ${conn.connection.host}`);

    }catch(error){
        console.log("MongoDB connection error:", error);
    }
}


