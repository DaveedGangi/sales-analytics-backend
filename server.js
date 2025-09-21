const express=require("express");
const cors=require("cors");
require("dotenv").config();

const generateAnalyticsReports=require("./analytics");

const app=express();
app.use(cors());
app.use(express.json());

const PORT=process.env.PORT || 5000; 

app.post("/analytics",async(req,res)=>{

    const {start_date,end_date}=req.body;
    try{
        if(!start_date || !end_date){
            return res.status(400).json({message:"Invalid dates"});
        }
        else{
            const analyticData=await generateAnalyticsReports(start_date,end_date);
            res.status(200).json({message:"Analytics generated",data:analyticData});
        }
    }
    catch(err){
        console.log("error while fetching",err.message);
        res.status(500).json({message:"error server side"});
    }


})
app.listen(PORT,()=> {console.log(`server is running on port ${PORT}`)} );