import OpenAI from 'openai';
import 'dotenv/config'
import express from "express";
import cors from "cors"
import mongoose, { mongo } from 'mongoose';
import chatRoutes from "./routes/chat.js "

const app=express();
const PORT=8080;



app.use(express.json())
app.use(cors())

app.use("/api",chatRoutes)

app.listen(PORT, () => {
    console.log(`server running on ${PORT}`)
    connectDb();
})

const connectDb= async () => {

    try {
         await mongoose.connect(process.env.MONGODB_URI);
         console.log("connected")

    } catch (err){
        console.log("failed to connect ", err);
    }

}

import authRoutes from "./routes/auth.js";

app.use("/api/auth", authRoutes);



// app.post("/test" , async (req , res) =>{

//     const options= {
//         method:"POST",
//         headers:{
//             "Content-Type": "application/json" ,
//             "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
//         },
//         body:JSON.stringify({
//              "model": "llama-3.3-70b-versatile",
//              "messages": [{
//                        "role": "user",
//                        "content": req.body.message
//   }]
//         })
//     }
     
//    try {
//        const response=await fetch("https://api.groq.com/openai/v1/chat/completions",options)
//        const data=await response.json();
//        console.log(data.choices[0].message.content)
//        res.send(data);
//    }catch(err){
//     console.log(err);
//    }
// })


