import express from 'express';
import checkAuth from '../middlewares/isAuth.js';
import userDetails, { editProfile, getOtherUsers } from '../controllers/user.controller.js';
import { upload } from '../middlewares/multer.js';

const isAuthRouter=express.Router();

isAuthRouter.get("/currentuser", checkAuth, userDetails)//middleware introduced
isAuthRouter.put("/editprofile", checkAuth,upload.single("image"), editProfile)//middleware introduced
isAuthRouter.get("/getotherusers", checkAuth,getOtherUsers )//middleware introduced



export default isAuthRouter;