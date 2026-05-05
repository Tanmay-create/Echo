import express from 'express';
import checkAuth from '../middlewares/isAuth.js';
import { upload } from '../middlewares/multer.js';
import { getMessage, sendMessage } from '../controllers/message.controller.js';

const messageRouter=express.Router();

messageRouter.post("/sendmessage/:receiver", checkAuth,upload.single("image"), sendMessage)//middleware introduced
messageRouter.get("/getmessage/:receiver", checkAuth, getMessage)//middleware introduced




export default messageRouter;