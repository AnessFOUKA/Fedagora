import express from "express"
import { startPublicRESTAPI, closePublicRESTAPI } from "../../../public/REST/PublicRESTAPI.js";

const PublicRESTAPIStatusRoute=express.Router();

PublicRESTAPIStatusRoute.post("/start",async (req, res)=>{
    try{
        const attempt=await startPublicRESTAPI(req.body.scripts);
        res.status(200).json({
            "status":attempt
        });
    }catch(error){
        if(error instanceof Error){
            res.status(500).json({
                "status":error.message
            });
        }
    }
});

PublicRESTAPIStatusRoute.get("/close",async(req, res)=>{
    try{
        const attempt=await closePublicRESTAPI();
        res.status(200).json({
            "status":attempt
        });
    }catch(error){
        if(error instanceof Error){
            res.status(500).json({
                "status":error.message
            });
        }
    }
});

export default PublicRESTAPIStatusRoute;