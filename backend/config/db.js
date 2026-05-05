import mongoose from "mongoose";

const connection= async()=>{
    try{

        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB is connected");

    } catch(err){
        console.log("DB error", err);
    }
}

export default connection;