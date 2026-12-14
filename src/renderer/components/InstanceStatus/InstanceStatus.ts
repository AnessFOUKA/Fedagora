import StandardBox from "../Common/StandardBox.js";
import LogsBox from "./LogsBox.js";
import serverStatusTab from "./serverStatusTab.js";
import {addLog, APIsStatus} from "../../Stores/InstanceStatusStore.js";
import { getScriptsDatas } from "../../Stores/ScriptsListStore.js";

function InstanceStatus(): HTMLDivElement{
    const logsBox=LogsBox();

    const instanceStatus=StandardBox("60vw","70vh","2px solid rgb(0,0,0,0)","0px");
    instanceStatus.style.marginLeft="2vw";
    instanceStatus.style.marginTop="14vh";
    instanceStatus.style.marginBottom="14vh";
    instanceStatus.style.gap="1vh";
    
    function setDynamicDimensions(): void{
        if(window.innerWidth<960){
            instanceStatus.style.marginLeft="19.2px";
        }else{
            instanceStatus.style.marginLeft="2vw";
        }

        if(window.innerHeight<544){
            instanceStatus.style.marginTop="76.160px";
            instanceStatus.style.marginBottom="76.160px";
            instanceStatus.style.gap="5.44px";
        }else{
            instanceStatus.style.marginTop="14vh";
            instanceStatus.style.marginBottom="14vh";
            instanceStatus.style.gap="1vh";
        }
    }

    setDynamicDimensions();

    window.addEventListener("resize",setDynamicDimensions);

    instanceStatus.appendChild(serverStatusTab("Websocket API","rgb(255, 211, 124)",`
            linear-gradient(
                135deg,
                rgba(255, 170, 0, 0.169),
                rgba(255, 170, 0, 0)
            )
        `,"rgb(255, 239, 208)","togglePublicWsApiStatus",(toggleStatus: ()=>void)=>{
        (async()=>{
            if(!APIsStatus.togglePublicWsApiStatus){
                const request=await fetch("http://127.0.0.1:8000/PublicWSAPIStatusRoute/start");
                const response=await request.json();
                console.log(response);
                addLog(`WS API: ${response.status}`);
                if(request.ok){
                    toggleStatus();
                    APIsStatus.togglePublicWsApiStatus=true;
                }
            }else{
                const request=await fetch("http://127.0.0.1:8000/PublicWSAPIStatusRoute/close");
                const response=await request.json();
                console.log(response);
                addLog(`WS API: ${response.status}`);
                if(request.ok){
                    toggleStatus();
                    APIsStatus.togglePublicWsApiStatus=false;
                }
            }
        })()
    }));
    instanceStatus.appendChild(serverStatusTab("REST API","rgb(116, 202, 255)",`
            linear-gradient(
                135deg,
                rgba(0, 157, 255, 0.169),
                rgba(0, 157, 255, 0)
            )
        `,"rgb(209, 237, 255)","togglePublicRestApiStatus",(toggleStatus: ()=>void)=>{
        (async()=>{
            if(!APIsStatus.togglePublicRestApiStatus){
                const request=await fetch("http://127.0.0.1:8000/PublicRESTAPIStatusRoute/start",{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify({
                        scripts:getScriptsDatas()
                    })
                });
                const response=await request.json();
                console.log(response);
                addLog(`REST API: ${response.status}`);
                if(request.ok){
                    toggleStatus();
                    APIsStatus.togglePublicRestApiStatus=true;
                }
            }else{
                const request=await fetch("http://127.0.0.1:8000/PublicRESTAPIStatusRoute/close");
                const response=await request.json();
                console.log(response);
                addLog(`REST API: ${response.status}`);
                if(request.ok){
                    toggleStatus();
                    APIsStatus.togglePublicRestApiStatus=false;
                }
            }
        })()
    }));

    instanceStatus.appendChild(logsBox);

    return instanceStatus;
}

export default InstanceStatus;