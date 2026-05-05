import jwt from "jsonwebtoken";

const genToken=(userId)=>{

    try{

        const token= jwt.sign({userId}, process.env.JWT_SECRET_TOKEN, {expiresIn:'7d'});
        
        return token;

    }catch(err){

        console.log("token isn't generated!", err);
    }

}

export default genToken;