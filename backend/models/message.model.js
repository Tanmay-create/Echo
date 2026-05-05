import mongoose from 'mongoose';

const messageSchema= new mongoose.Schema({

    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel",
        required:true
    },
    receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel",
        required:true
    }, 
    message:{
        type:String,
        default:""

    },
    image:{
        type:String,
        default:""
    }
}, {timestamps:true})

const message=mongoose.model("message", messageSchema )

export default message;