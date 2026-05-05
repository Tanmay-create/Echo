import mongoose from "mongoose";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";

export const signup= async(req,res)=>{

 try{

    const {name, username, email, password, image, phone}=req.body;
    
    const userDoc= await userModel.findOne({username});

    if(userDoc){
        return res.status(400).json({message:"username already exist!"});
    }

    const emailDoc= await userModel.findOne({email});

    if(emailDoc){
        return res.status(400).json({message:"email already exists"});
    }

    if(password.length<6){
        return res.status(400). json({message:"passsword must be atleast equal or more than 6 letters!"});
    }

    const hashedPassword= await bcrypt.hash(password, 10);

    const userCreate= await userModel.create({
        name, 
        username,
        password:hashedPassword,
        email,
        image,
        phone
    })

    const token=genToken(userCreate._id);

    res.cookie("token", token,{
        httpOnly:true,
        maxAge:7*24*60*60*1000,
        sameSite:"strict",
        secure:false
    })

    return res.status(201).json(userCreate);

    }catch(err){
        
        return res.status(500).json(err);

    }

}

export const signin= async(req,res)=>{

 try{

    const {email, password}=req.body;

    const emailDoc= await userModel.findOne({email});

    if(!emailDoc){
        return res.status(400).json({message:"email is not registered. Go and register yourself"});
    }

    const isMatch= await bcrypt.compare(password, emailDoc.password);

    if(!isMatch){
        return res.status(400).json({message:"password doesn't match"});
    }


    const token=genToken(emailDoc._id);

    res.cookie("token", token,{
        httpOnly:true,
        maxAge:7*24*60*60*1000,
        sameSite:"strict",
        secure:false
    })

    return res.status(200).json(emailDoc);

    }catch(err){
        
        return res.status(500).json({message:"server error"});

    }

}

export const logout= async(req,res)=>{

    try{

        res.clearCookie("token");
        return res.status(200).json({message:"successfully logout!!"});

    }catch(err){
        return res.status(500).json({message:"server error"});
    }

}