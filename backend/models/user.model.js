import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name:{
        type:String
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default:""
    },
    phone:{
        type: String,
        default:"",
        trim: true
    }
},{timestamps:true})

const userModel=mongoose.model("userModel", userSchema);

export default userModel;