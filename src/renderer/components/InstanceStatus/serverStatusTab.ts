import StartServerButton from "./ChangeServerStatusButton.js";

function serverStatusTab(serverName: string, color: string, callback: ()=>void): HTMLDivElement{
    const serverStatusTab=document.createElement("div");
    serverStatusTab.classList.add("serverStatusTab",color);

    const serverNameElement=document.createElement("label");
    serverNameElement.innerText=serverName;

    const serverState=document.createElement("label");
    serverState.innerText="OFF";
    serverState.classList.add("serverState","OFF");
    
    serverStatusTab.appendChild(serverNameElement);
    serverStatusTab.appendChild(serverState);
    serverStatusTab.appendChild(StartServerButton("change status",color,()=>{
        const newState=serverState.innerText=="ON"?"OFF":"ON";
        serverState.classList.replace(serverState.innerText,newState);
        serverState.innerText=newState;
        callback();
    }));
    return serverStatusTab;
}

export default serverStatusTab;