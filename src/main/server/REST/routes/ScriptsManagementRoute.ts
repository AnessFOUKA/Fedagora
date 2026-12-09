import express from "express"
import fs from "fs/promises"
import { join } from "node:path";

async function getScriptsFilenames(folderName: string): Promise<string[]>{
    try{
        let filenames: string[]=[];
        const folder=await fs.opendir(folderName);
        for await(let unit of folder){
            const filepath=join(folderName,unit.name);
            if(unit.isDirectory()){
                filenames=filenames.concat(await getScriptsFilenames(filepath));
            }else{
                filenames.push(filepath);
            }
        }
        return filenames;
    }catch(error){
        throw error;
    }
}

const ScriptsManagementRoute=express.Router();

ScriptsManagementRoute.get("/getScriptsFilenames",async (req, res)=>{
    try{
        const scriptsFilenames=await getScriptsFilenames("./scripts");
        res.status(200).json({
            "status":scriptsFilenames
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