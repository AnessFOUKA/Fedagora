import { config } from "dotenv";
import { WebSocketServer } from "ws";

let PublicWebSocketAPI: WebSocketServer | null= null;

export async function startPublicWebSocketAPI(): Promise<string | Error>{
    config();
    const PublicWebSocketAPIPort=process.env.PUBLIC_WS_API_PORT;
    
    try{
        return await new Promise((resolve,reject)=>{
            PublicWebSocketAPI=new WebSocketServer({
                port:Number(PublicWebSocketAPIPort)
            });
            
            PublicWebSocketAPI.on("listening",()=>{
                console.log(`public WS API started on port ${PublicWebSocketAPIPort} !`);
                resolve(`public WS API started on port ${PublicWebSocketAPIPort} !`);
            });

            PublicWebSocketAPI.on("error",(error: Error)=>{
                console.log(`public web socket api failed to start : ${error.message}`);
                reject(new Error(`public web socket api failed to start : ${error.message}`));
            });
        })
    }catch(error){
        PublicWebSocketAPI=null;
        throw error;
    }
}

export async function closePublicWebSocketAPI(): Promise<string | Error>{
    try{
        return await new Promise((resolve,reject)=>{
            if(PublicWebSocketAPI){
                PublicWebSocketAPI.close((error: Error | undefined)=>{
                    if(!error){
                        PublicWebSocketAPI=null;
                        console.log("public WS API closed successfully");
                        resolve("public WS API closed successfully");
                    }else{
                        console.log("public WS API failed to close");
                        reject(new Error("public WS API failed to close"));
                    }
                })
            }else{
                console.log("public WS API failed to close");
                reject(new Error("public WS API failed to close"));
            }
        });
    }catch(error){
        throw error;
    }
}