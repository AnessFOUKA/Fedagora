import express from "express"
import { startPublicAPI, closePublicAPI } from "../../public/PublicAPI.js";

const PublicRESTAPIStatus=express.Router();

PublicRESTAPIStatus.get("/startPublicAPI",async (req, res)=>{
    try{
        const attempt=await startPublicAPI();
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

PublicRESTAPIStatus.get("/closePublicAPI",async(req, res)=>{
    try{
        const attempt=await closePublicAPI();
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