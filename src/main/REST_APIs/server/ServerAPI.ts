import express from "express"
import cors from "cors"
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path"
import PublicRESTAPIStatus from "./routes/PublicRESTAPIStatus.js";

const api=express();
api.use(cors());
api.use(express.json());
api.use("/serverFrontend",express.static(join(dirname(fileURLToPath(import.meta.url)),"../../../renderer")));
api.use("/PublicRESTAPIStatus",PublicRESTAPIStatus);

function startServerAPI(){
    config();
    const serverAPIPort=process.env.SERVER_API_PORT;
    api.listen(serverAPIPort,()=>{
        console.log(`server REST API started on port ${serverAPIPort} !`);
        console.log(`frontend is served on http://127.0.0.1:${serverAPIPort}/serverFrontend`);
    });
}

export default startServerAPI;