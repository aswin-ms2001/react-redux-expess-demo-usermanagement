import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors"

dotenv.config();
const app = express();
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true,
    allowedHeaders:["Content-type","Authorization"]
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Connect to MongoDB");
    app.listen(process.env.PORT,()=>{
        console.log(`Server started Listening at ${process.env.PORT}`)
    }) 
}).catch((err)=>console.log(err));



