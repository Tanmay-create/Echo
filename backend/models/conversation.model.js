import mongoose from "mongoose"

const conversationSchema= new mongoose.Schema({

    participants:[
        {type:mongoose.Schema.Types.ObjectId,
         ref:"userModel"   
        }
    ],

    messages:[
        {type:mongoose.Schema.Types.ObjectId,
          ref:"message"  
        }
    ]

}, {timestamps:true})

const conversation=mongoose.model("conversation", conversationSchema)

export default conversation