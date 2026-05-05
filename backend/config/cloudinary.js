import{v2 as cloudinary} from 'cloudinary'


const uploadOnCloud=async(filename)=>{
     cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.API_KEY, 
        api_secret:process.env.API_SECRET
    });

    const uploadResult=await cloudinary.uploader.upload(filename);
    let result=uploadResult.secure_url;
    return result
}

export default uploadOnCloud;