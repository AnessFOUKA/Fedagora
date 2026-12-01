import express from "express"
import { startPublicAPI, closePublicAPI } from "../../public/PublicAPI.js";

const PublicRESTAPIStatus=express.Router();

PublicRESTAPIStatus.get("/startPublicAPI",(req, res)=>{
    try{
        const attempt=startPublicAPI();
        res.status(200).json({
            "status":"success"
        });
    }catch(error){
        if(error instanceof Error){
            res.status(500).json({
                "status":error.message
            });
        }
    }
});

PublicRESTAPIStatus.get("/closePublicAPI",(req, res)=>{
    try{
        const attempt=closePublicAPI();
        res.status(200).json({
            "status":"success"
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