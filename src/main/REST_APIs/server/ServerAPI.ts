import express from "express"
import cors from "cors"
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path"
import PublicRESTAPIStatus from "./routes/PublicRESTAPIStatus.js";
import { Server } from "http"

const api=express();
api.use(cors());
api.use(express.json());
api.use("/serverFrontend",express.static(join(dirname(fileURLToPath(import.meta.url)),"../../../renderer")));
api.use("/PublicRESTAPIStatus",PublicRESTAPIStatus);

let server: Server | null=null;

function startServerAPI(): void{
    config();
    const serverAPIPort=process.env.SERVER_REST_API_PORT;
    server=api.listen(serverAPIPort,()=>{});
    server.on("listening",()=>{
        console.log(`server REST API started on port ${serverAPIPort} !`);
        console.log(`frontend is served on http://127.0.0.1:${serverAPIPort}/serverFrontend`);
    })
    server.on("error", (error: Error)=>{
        console.log(`Server REST API failed to start : ${error.message}`);
    });
}

export default startServerAPI;