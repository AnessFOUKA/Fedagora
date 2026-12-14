import express from "express"
import cors from "cors"
import { config } from "dotenv";
import http from "http";
import { type LimitedRESTMainFunction, type RESTMainFunctions, type RootRESTMainFunction, type ScriptData } from "../../types.js";
import { pathToFileURL } from "url";
import { callbackAPIRootMethods } from "../../CallbackAPI.js";

const PublicRESTAPI=express();
PublicRESTAPI.use(express.json());
PublicRESTAPI.use(cors());

let PublicRESTAPIServer: http.Server | null=null;

async function getRESTMainFunctions(scriptsData: ScriptData[]): Promise<RESTMainFunctions>{
    try{
        let mainFunctions: RESTMainFunctions={
            root:[],
            limited:[]
        }

        for(let scriptData of scriptsData){
            const fileExports=await import(pathToFileURL(scriptData.name).href);
            if(fileExports.REST_main==undefined){
                throw new Error(`REST_main is undefined in ${scriptData.name}`);
            }
            if(scriptData.name.endsWith(".fedagora.js")){
                let mainFunction: LimitedRESTMainFunction=fileExports.REST_main;
                mainFunctions.limited.push(mainFunction);
            }else if(scriptData.name.endsWith(".fedagora.root.js")){
                let mainFunction: RootRESTMainFunction=fileExports.REST_main;
                mainFunctions.root.push(mainFunction);
            }
        }
        return mainFunctions;
    }catch(error){
        throw error;
    }
}

function executeRESTMainFunctions(restMainFunctions: RESTMainFunctions){
    try{
        for(let limitedRestMainFunction of restMainFunctions.limited){
            limitedRestMainFunction();
        }
        for(let rootRestMainFunction of restMainFunctions.root){
            rootRestMainFunction();
        }
    }catch(error){
        throw error;
    }
}

export async function startPublicRESTAPI(scriptsData: ScriptData[]): Promise<string>{
    config();
    const publicRESTAPIPort=process.env.PUBLIC_REST_API_PORT;
    try{
        const RESTMainFunctions=await getRESTMainFunctions(scriptsData);
        executeRESTMainFunctions(RESTMainFunctions);
        return await new Promise(async (resolve, reject)=>{
            PublicRESTAPIServer=PublicRESTAPI.listen(publicRESTAPIPort,()=>{});
            PublicRESTAPIServer.on("listening",()=>{
                console.log(`public REST API started on port ${publicRESTAPIPort} !`);
                resolve(`public REST API is served on port ${publicRESTAPIPort} !`);
            })
            PublicRESTAPIServer.on("error",(error: Error)=>{
                console.log(`public REST API failed to start : ${error.message}`);
                reject(new Error(`public REST API failed to start : ${error.message}`));
            });
        })
    }catch(error){
        PublicRESTAPIServer=null;
        throw error;
    }
}

export async function closePublicRESTAPI(): Promise<string>{
    try{
        return await new Promise((resolve,reject)=>{
            if(PublicRESTAPIServer){
                PublicRESTAPIServer.close((error: Error | undefined)=>{
                    if(!error){
                        console.log(`public REST API closed successfully !`);
                        PublicRESTAPIServer=null;
                        resolve(`public REST API closed successfully !`);
                    }else{
                        console.log(`public REST API failed to close : ${error.message}`);
                        reject(new Error(`public REST API failed to close : ${error.message}`));
                    }
                });
            }else{
                console.log("public REST API failed to close : public REST API was not opened");
                reject(new Error("public REST API failed to close : public REST API was not opened"))
            }
        })
    }catch(error){
        throw error;
    }
}