import express from "express"
import fs from "fs/promises"
import { join } from "node:path";
import { type ScriptData } from "../../../types.js";

async function getScriptsDatas(folderName: string): Promise<ScriptData[]>{
    try{
        let scriptsDatas: ScriptData[]=[];
        const folder=await fs.opendir(folderName);
        for await(let unit of folder){
            const filepath=join(folderName,unit.name);
            if(unit.isDirectory()){
                scriptsDatas=scriptsDatas.concat(await getScriptsDatas(filepath));
            }else{
                scriptsDatas.push({name:filepath, status:false});
            }
        }
        return scriptsDatas;
    }catch(error){
        throw error;
    }
}

const ScriptsManagementRoute=express.Router();

ScriptsManagementRoute.get("/getScriptsDatas",async (req, res)=>{
    try{
        const scriptsDatas=await getScriptsDatas("./scripts");
        res.status(200).json({
            "status":scriptsDatas
        });
    }catch(error){
        if(error instanceof Error){
            res.status(500).json({
                "status":error.message
            });
        }
    }
});

export default ScriptsManagementRoute;