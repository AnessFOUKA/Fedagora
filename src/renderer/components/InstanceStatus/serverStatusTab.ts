import {APIsStatus} from "../../Stores/InstanceStatusStore.js";
import StandardBox from "../Common/StandardBox.js";
import StartServerButton from "./ChangeServerStatusButton.js";

function serverStatusTab(serverName: string, borderColor: string, backgroundColor: string, textColor: string, toggleBoolean: string, callback: (...args: any)=>void): HTMLDivElement{
    const serverStatusTab=StandardBox("58vw","13vh",`2px solid ${borderColor}`,"10px",backgroundColor);
    serverStatusTab.style.flexShrink="0";
    serverStatusTab.style.paddingLeft="1vw";
    serverStatusTab.style.paddingTop="2vh";
    serverStatusTab.style.paddingBottom="2vh";
    serverStatusTab.style.gap="0.5vh";
    serverStatusTab.style.fontFamily="arial";
    serverStatusTab.style.color=textColor;

    function  setDynamicDimensions(){
        if(window.innerWidth<960){
            serverStatusTab.style.paddingLeft="9.600px";
        }else{
            serverStatusTab.style.paddingLeft="1vw";
        }

        if(window.innerHeight<544){
            serverStatusTab.style.paddingTop="10.880px";
            serverStatusTab.style.paddingBottom="10.880px";
            serverStatusTab.style.gap="2.72px";
        }else{
            serverStatusTab.style.paddingTop="2vh";
            serverStatusTab.style.paddingBottom="2vh";
            serverStatusTab.style.gap="0.5vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    const serverNameElement=document.createElement("label");
    serverNameElement.innerText=serverName;

    const serverState=document.createElement("label");
    serverState.innerText=APIsStatus[toggleBoolean]?"ON":"OFF";
    serverState.style.color=APIsStatus[toggleBoolean]?"rgb(181, 255, 181)":"rgb(255, 183, 183)";

    function toggleStatus(): void{
        serverState.style.color=serverState.style.color=="rgb(255, 183, 183)"?"rgb(181, 255, 181)":"rgb(255, 183, 183)";
        serverState.innerText=serverState.innerText=="ON"?"OFF":"ON";
    }
    
    serverStatusTab.appendChild(serverNameElement);
    serverStatusTab.appendChild(serverState);
    serverStatusTab.appendChild(StartServerButton("change status",borderColor,textColor,()=>{
        callback(toggleStatus);
    }));
    return serverStatusTab;
}

export default serverStatusTab;