import express from "express"
import cors from "cors"
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path"
import PublicRESTAPIStatus from "./routes/PublicRESTAPIStatus.js";
import { Server } from "http"
import PublicWSAPIStatus from "./routes/PublicWSAPIStatus.js";

const api=express();
api.use(cors());
api.use(express.json());
api.use("/serverFrontend",express.static(join(dirname(fileURLToPath(import.meta.url)),"../../../renderer")));
api.use("/PublicRESTAPIStatus",PublicRESTAPIStatus);
api.use("/PublicWSAPIStatus",PublicWSAPIStatus);

let ServerREST: Server | null=null;

function startServerAPI(): void{
    config();
    const ServerRESTAPIPort=process.env.SERVER_REST_API_PORT;
    ServerREST=api.listen(ServerRESTAPIPort,()=>{});
    ServerREST.on("listening",()=>{
        console.log(`server REST API started on port ${ServerRESTAPIPort} !`);
        console.log(`frontend is served on http://127.0.0.1:${ServerRESTAPIPort}/serverFrontend`);
    })
    ServerREST.on("error", (error: Error)=>{
        console.log(`server REST API failed to start : ${error.message}`);
    });
}

export default startServerAPI;