import StandardBox from "../Common/StandardBox.js";
import LogsBox from "./LogsBox.js";
import serverStatusTab from "./serverStatusTab.js";

function InstanceStatus(): HTMLDivElement{
    const logsBox=LogsBox();

    function createReceivedLogEvent(log: string): CustomEvent{
        return new CustomEvent("logReceivedEvent",{
            detail:{
                "receivedLog":log
            }
        });
    }

    const instanceStatus=StandardBox("60vw","70vh","2px solid rgb(0,0,0,0)","0px");
    instanceStatus.style.marginLeft="2vw";
    instanceStatus.style.marginTop="14vh";
    instanceStatus.style.marginBottom="14vh";
    instanceStatus.style.gap="1vh";

    const data={
        togglePublicRestApiStatus:false,
        togglePublicWsApiStatus:false
    }
    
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
        `,"rgb(255, 239, 208)",(toggleStatus: ()=>void)=>{
        (async()=>{
            if(!data.togglePublicWsApiStatus){
                const request=await fetch("http://127.0.0.1:8000/PublicWSAPIStatus/start");
                const response=await request.json();
                console.log(response);
                const receivedLogEvent=createReceivedLogEvent(`Public WS API : ${response.status}`);

                logsBox.dispatchEvent(receivedLogEvent);
                if(request.ok){
                    toggleStatus();
                    data.togglePublicWsApiStatus=true;
                }
            }else{
                const request=await fetch("http://127.0.0.1:8000/PublicWSAPIStatus/close");
                const response=await request.json();
                console.log(response);
                const receivedLogEvent=createReceivedLogEvent(`Public WS API : ${response.status}`);

                logsBox.dispatchEvent(receivedLogEvent);
                if(request.ok){
                    toggleStatus();
                    data.togglePublicWsApiStatus=false;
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
        `,"rgb(209, 237, 255)",(toggleStatus: ()=>void)=>{
        (async()=>{
            if(!data.togglePublicRestApiStatus){
                const request=await fetch("http://127.0.0.1:8000/PublicRESTAPIStatus/start");
                const response=await request.json();
                console.log(response);
                const receivedLogEvent=createReceivedLogEvent(`Public REST API : ${response.status}`);

                logsBox.dispatchEvent(receivedLogEvent);
                if(request.ok){
                    toggleStatus();
                    data.togglePublicRestApiStatus=true;
                }
            }else{
                const request=await fetch("http://127.0.0.1:8000/PublicRESTAPIStatus/close");
                const response=await request.json();
                console.log(response);
                const receivedLogEvent=createReceivedLogEvent(`Public REST API : ${response.status}`);

                logsBox.dispatchEvent(receivedLogEvent);
                if(request.ok){
                    toggleStatus();
                    data.togglePublicRestApiStatus=false;
                }
            }
        })()
    }));

    instanceStatus.appendChild(logsBox);

    return instanceStatus;
}

export default InstanceStatus;