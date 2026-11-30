import express from "express"
import { config } from "dotenv"
import cors from "cors"
import { fileURLToPath } from "node:url"
import { join, dirname } from "node:path"

console.log("Fedagora-server start up");
config();
const serverAPI=express();
const serverAPIPort=process.env.SERVER_API_PORT;
serverAPI.use(express.json());
serverAPI.use(cors());
serverAPI.use("/serverFrontend",express.static(join(dirname(fileURLToPath(import.meta.url)),"../renderer")));

serverAPI.listen(serverAPIPort,()=>{
    console.log(`server api started at ${serverAPIPort}`);
    console.log(`server frontend is served here : http://127.0.0.1:${serverAPIPort}/serverFrontend`);
});

const publicAPI=express();
const publicAPIPort=process.env.PUBLIC_API_PORT;

publicAPI.listen(publicAPIPort,()=>{
    console.log(`public api started at ${publicAPIPort}`);
});