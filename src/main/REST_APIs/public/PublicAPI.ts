import express from "express"
import cors from "cors"
import { config } from "dotenv";
import http from "http";

const PublicAPI=express();
PublicAPI.use(express.json());
PublicAPI.use(cors());

let PublicAPIServer: http.Server | null=null;

export function startPublicAPI(): void | Error{
    config();
    const publicAPIPort=process.env.PUBLIC_API_PORT;
    PublicAPIServer=PublicAPI.listen(publicAPIPort,()=>{
        console.log(`public REST API started on port ${publicAPIPort} !`);
    });

    if(!PublicAPIServer){
        throw new Error("PublicAPI launch failed");
    }
}

export function closePublicAPI(): void | Error{
    if(!PublicAPIServer){
        throw new Error("public has not been started up.");
    }else{
        PublicAPIServer.close(()=>{
            console.log(`public REST API closed successfully !`);
        });
    }
}