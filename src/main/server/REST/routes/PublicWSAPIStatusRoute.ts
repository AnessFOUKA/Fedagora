import express from "express"
import { closePublicWebSocketAPI, startPublicWebSocketAPI } from "../../../public/WS/PublicWebSocketAPI.js";

const PublicWSAPIStatusRoute=express.Router();

PublicWSAPIStatusRoute.get("/start",async (req, res)=>{
    try{
            const attempt=await startPublicWebSocketAPI();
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

PublicWSAPIStatusRoute.get("/close",async (req, res)=>{
    try{
        const attempt=await closePublicWebSocketAPI();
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

export default PublicWSAPIStatusRoute;