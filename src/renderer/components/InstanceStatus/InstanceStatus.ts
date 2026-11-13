import serverStatusTab from "./serverStatusTab.js";

function InstanceStatus(): HTMLDivElement{
    const instanceStatus=document.createElement("div");
    instanceStatus.id="InstanceStatus";
    instanceStatus.appendChild(serverStatusTab("Websocket API","orange",()=>{
        console.log("aa");
    }));
    instanceStatus.appendChild(serverStatusTab("REST API","blue",()=>{
        console.log("bb");
    }));
    return instanceStatus;
}

export default InstanceStatus;