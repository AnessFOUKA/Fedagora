import express from "express"
import cors from "cors"
import { config } from "dotenv";
import http from "http";

const PublicAPI=express();
PublicAPI.use(express.json());
PublicAPI.use(cors());

let PublicAPIServer: http.Server | null=null;

export async function startPublicAPI(): Promise<string | Error>{
    config();
    const publicAPIPort=process.env.PUBLIC_REST_API_PORT;
    
    try{
        return await new Promise((resolve, reject)=>{
            PublicAPIServer=PublicAPI.listen(publicAPIPort,()=>{});
            PublicAPIServer.on("listening",()=>{
                console.log(`public REST API started on port ${publicAPIPort} !`);
                resolve(`public REST API started on port ${publicAPIPort} !`);
            })
            PublicAPIServer.on("error",(error: Error)=>{
                PublicAPIServer=null;
                console.log(`PublicAPI launch failed ${error.message}`);
                reject(new Error(`PublicAPI launch failed ${error.message}`));
            });
        })
    }catch(error){
        throw error;
    }
}

export async function closePublicAPI(): Promise<string | Error>{
    try{
        return await new Promise((resolve,reject)=>{
            if(PublicAPIServer){
                PublicAPIServer.close((error: Error | undefined)=>{
                    if(!error){
                        console.log(`public REST API closed successfully !`);
                        resolve(`public REST API closed successfully !`);
                    }else{
                        reject(new Error("public REST API failed to close"));
                    }
                });
            }else{
                reject(new Error("public REST API failed to close"))
            }
        })
    }catch(error){
        throw error;
    }
}