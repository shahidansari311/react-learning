import express from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config();
const app=express();

app.use(express.json());
app.use(cors({
    origin:[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        //Add production url
    ],
    credentials:true,
    methods:["GET","POST"],
    allowedHeaders:["Content-Type","Authorization"]
}));

app.get("/api/message",(req,res)=>{
    res.json({
        message:"hello from server",
    })
});

const PORT=process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
})