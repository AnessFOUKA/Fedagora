import express from "express"
import cors from "cors"
import { config } from "dotenv";
import http from "http";

const PublicRESTAPI=express();
PublicRESTAPI.use(express.json());
PublicRESTAPI.use(cors());

let PublicRESTAPIServer: http.Server | null=null;

export async function startPublicRESTAPI(): Promise<string | Error>{
    config();
    const publicRESTAPIPort=process.env.PUBLIC_REST_API_PORT;
    
    try{
        return await new Promise((resolve, reject)=>{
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

export async function closePublicRESTAPI(): Promise<string | Error>{
    try{
        return await new Promise((resolve,reject)=>{
            if(PublicRESTAPIServer){
                PublicRESTAPIServer.close((error: Error | undefined)=>{
                    if(!error){
                        console.log(`public REST API closed successfully !`);
                        PublicRESTAPIServer=null;
                        resolve(`public REST API closed successfully !`);
                    }else{
                        console.log("public REST API failed to close");
                        reject(new Error("public REST API failed to close"));
                    }
                });
            }else{
                console.log("public REST API failed to close");
                reject(new Error("public REST API failed to close"))
            }
        })
    }catch(error){
        throw error;
    }
}