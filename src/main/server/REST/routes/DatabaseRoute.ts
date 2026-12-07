import express from "express"
import { clearDatabase, pg } from "../../../../Database/db.js";

const DatabaseRoute=express.Router();

DatabaseRoute.post("/query",async (req, res)=>{
    try{
        console.log(req.body);
        const attempt=await pg?.query(req.body.instruction);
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

export default DatabaseRoute;