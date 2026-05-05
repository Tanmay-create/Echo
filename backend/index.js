import express from "express";
import dotenv from "dotenv";
import connection from "./config/db.js"
import authRouter from "./routes/auth.route.js";
import cors from "cors";
import cookieParser from "cookie-parser"
import isAuthRouter from "./routes/isAuth.route.js"
import messageRouter from "./routes/message.routes.js";
import { server, app } from './socket/socket.js'


dotenv.config();

const PORT=process.env.PORT || 5000;


app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRouter);
app.use('/api/details', isAuthRouter);
app.use('/api/message', messageRouter);


server.listen(PORT, ()=>{
    connection();
    console.log(`server is live at ${PORT}`);
})