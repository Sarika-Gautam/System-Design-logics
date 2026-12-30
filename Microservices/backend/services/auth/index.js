import express from "express"
import dotenv from "dotenv"
dotenv.config()

const port = process.env.PORT || 8001
const app = express()

app.get("/",(req,res)=>{
    return res.status(200).json({message:"hello from auth services"})
})

app.listen(port,()=>{
    console.log("Server started at 8001")
})

