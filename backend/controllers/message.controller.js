import uploadOnCloud from "../config/cloudinary.js";
import conversation from "../models/conversation.model.js";
import messageModel from "../models/message.model.js";
import { getReceiverId, io } from "../socket/socket.js";


export const sendMessage=async(req,res)=>{

    try{

        let sender=req.userId;
        let {receiver}=req.params;
        let {message}=req.body;

        let image;
        if(req.file){
            image= await uploadOnCloud(req.file.path);
        }

        const messageDoc= await messageModel.create({
            sender,receiver, message, image
        })

        let conversationDoc=await conversation.findOne({
            participants:{$all:[sender,receiver]}
        })

        if(!conversationDoc){
               conversationDoc= await conversation.create({
                participants:[sender,receiver],
                messages:[messageDoc._id]
                
            })
        }else{
            conversationDoc.messages.push(messageDoc._id);
             await conversationDoc.save();
        }

        let receiverSocketId=getReceiverId(receiver);
        if(receiverSocketId){
            io.to(receiverSocketId).emit("setMessage", messageDoc)
        }

        return res.status(201).json(messageDoc)



    }catch(err){
       return  res.status(500).json({message:"internal server error"})
    }
}

export const getMessage=async(req,res)=>{

    try{

        let sender=req.userId;
        let {receiver}=req.params;

        let conversationDoc= await conversation.findOne({
            participants:{$all:[sender,receiver]}
        }).populate("messages")

        if(!conversationDoc){
            return res.status(400).json({message:"conversation was not found"})
        }

        return res.status(200).json(conversationDoc?.messages)
    }catch(err){
        return res.status(500).json({mesaage:"internal server error"})
    }
}