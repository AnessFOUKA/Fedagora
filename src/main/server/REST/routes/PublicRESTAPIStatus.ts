import express from "express"
import { startPublicRESTAPI, closePublicRESTAPI } from "../../../public/REST/PublicRESTAPI.js";

const PublicRESTAPIStatus=express.Router();

PublicRESTAPIStatus.get("/start",async (req, res)=>{
    try{
        const attempt=await startPublicRESTAPI();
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

PublicRESTAPIStatus.get("/close",async(req, res)=>{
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

export default PublicRESTAPIStatus;