import uploadOnCloud from '../config/cloudinary.js';
import model from '../models/user.model.js'


const userDetails=async(req,res)=>{

try{
    const userId=req.userId;

    const userDetails= await model.findById(userId).select("-password");

    if(!userDetails){
        res.status(400).json({message:"user details not found"});
    }

    res.status(200).json(userDetails)

}catch(err){
    res.status(500).json({message:"server error"});
}
}


export default userDetails;

export const editProfile=async(req,res)=>{

    try{
        const {phone}=req.body;
        let image;
        if(req.file){
           image= await uploadOnCloud(req.file.path);
        }

        let user_Doc=await model.findByIdAndUpdate(req.userId,{
            phone,
            image
        })

        if(!user_Doc){
            return res.status(400).json({message:"user not found"})
        }

        return res.status(200).json(user_Doc)
    }catch(err){
        return res.status(500).json({message:"internal server error"});
    }

}

export const getOtherUsers=async(req,res)=>{

    try{
        const userId=req.userId;

        const otherUsers= await model.find({
            _id:{$ne:userId}
        })

        if(!otherUsers.length){
            return res.status(400).json({messgae:"other users don't exist"});
        }

        return res.status(200).json(otherUsers)
    }catch(err){
        return res.status(500).json({message:"internal server error"})
    }
}