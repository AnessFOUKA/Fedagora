import express from "express"
import cors from "cors"
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path"
import PublicRESTAPIStatusRoute from "./routes/PublicRESTAPIStatusRoute.js";
import { Server } from "http"
import PublicWSAPIStatusRoute from "./routes/PublicWSAPIStatusRoute.js";
import DatabaseRoute from "./routes/DatabaseRoute.js";
import ScriptsManagementRoute from "./routes/ScriptsManagementRoute.js";

const api=express();
api.use(cors());
api.use(express.json());

api.use("/serverFrontend",express.static(join(dirname(fileURLToPath(import.meta.url)),"../../../renderer")));
api.use("/PublicRESTAPIStatusRoute",PublicRESTAPIStatusRoute);
api.use("/PublicWSAPIStatusRoute",PublicWSAPIStatusRoute);
api.use("/DatabaseRoute",DatabaseRoute);
api.use("/ScriptsManagementRoute",ScriptsManagementRoute);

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