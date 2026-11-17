import StartServerButton from "./ChangeServerStatusButton.js";

function serverStatusTab(serverName: string, borderColor: string, backgroundColor: string, textColor: string, callback: ()=>void): HTMLDivElement{
    const serverStatusTab=document.createElement("div");

    serverStatusTab.style.width="58vw";
    serverStatusTab.style.height="13vh";
    serverStatusTab.style.flexShrink="0";
    serverStatusTab.style.borderRadius="10px";
    serverStatusTab.style.paddingLeft="1vw";
    serverStatusTab.style.paddingTop="2vh";
    serverStatusTab.style.paddingBottom="2vh";
    serverStatusTab.style.display="flex";
    serverStatusTab.style.flexDirection="column";
    serverStatusTab.style.gap="0.5vh";
    serverStatusTab.style.fontFamily="arial";
    serverStatusTab.style.background=backgroundColor;
    serverStatusTab.style.color=textColor;
    serverStatusTab.style.border=`2px solid ${borderColor}`;

    window.addEventListener("resize",()=>{
        if(window.innerWidth<960){
            serverStatusTab.style.width="556.797px";
            serverStatusTab.style.paddingLeft="9.600px";
        }else{
            serverStatusTab.style.width="58vw";
            serverStatusTab.style.paddingLeft="1vw";
        }

        if(window.innerHeight<544){
            serverStatusTab.style.height="70.719px";
            serverStatusTab.style.paddingTop="10.880px";
            serverStatusTab.style.paddingBottom="10.880px";
            serverStatusTab.style.gap="2.72px";
        }else{
            serverStatusTab.style.height="13vh";
            serverStatusTab.style.paddingTop="2vh";
            serverStatusTab.style.paddingBottom="2vh";
            serverStatusTab.style.gap="0.5vh";
        }
    })

    const serverNameElement=document.createElement("label");
    serverNameElement.innerText=serverName;

    const serverState=document.createElement("label");
    serverState.innerText="OFF";
    serverState.style.color="rgb(255, 183, 183)";
    
    serverStatusTab.appendChild(serverNameElement);
    serverStatusTab.appendChild(serverState);
    serverStatusTab.appendChild(StartServerButton("change status",borderColor,textColor,()=>{
        serverState.style.color=serverState.style.color=="rgb(255, 183, 183)"?"rgb(181, 255, 181)":"rgb(255, 183, 183)";
        serverState.innerText=serverState.innerText=="ON"?"OFF":"ON";
        callback();
    }));
    return serverStatusTab;
}

export default serverStatusTab;