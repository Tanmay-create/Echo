import jwt from 'jsonwebtoken';

const checkAuth=async(req,res,next)=>{

    try{
        const token=req.cookies.token;
        
        if(!token){
            return res.status(400).json({message:"Token was not found"})
        }
        const verifyToken= await jwt.verify(token, process.env.JWT_SECRET_TOKEN);

        req.userId=verifyToken.userId;

        next();
    }catch(err){
        
        return res.status(500).json({message:"server error"});
    }
}

export default checkAuth;