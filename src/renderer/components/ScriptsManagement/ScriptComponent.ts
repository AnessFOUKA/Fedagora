import { getScriptData, toggleStatus } from "../../Stores/ScriptsListStore.js";
import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";

function ScriptComponent(): HTMLDivElement{
    const scriptComponent=StandardBox("59vw","17vh");
    scriptComponent.style.borderBottom="2px solid rgb(153, 0, 255)";
    scriptComponent.style.paddingTop="3vh";
    scriptComponent.style.paddingLeft="1vw";
    scriptComponent.style.overflowX="auto"
    scriptComponent.style.scrollbarColor="rgb(153, 0, 255) transparent";
    scriptComponent.style.scrollbarWidth="thin";
    scriptComponent.style.flexShrink="0";
    
    const scriptName=document.createElement("label");
    scriptName.innerText="name:"
    scriptName.style.color="rgb(249, 239, 255)";
    scriptName.style.flexShrink="0";
    scriptName.style.whiteSpace="nowrap";
    scriptComponent.appendChild(scriptName);

    const statusBlock=document.createElement("div");
    statusBlock.style.height="13vh";
    statusBlock.style.display="flex";
    statusBlock.style.flexDirection="row";
    statusBlock.style.alignItems="center";
    statusBlock.style.flexShrink="0";
    scriptComponent.appendChild(statusBlock);

    const toggleStatusButton=StandardButton({
        width:"10vw",
        height:"5vh",
        border:"2px solid rgb(153, 0, 255)",
        borderRadius:"5px",
        backgroundColor:"rgba(0,0,0,0)",
        text:"toggle status",
        textColor:"rgb(249, 239, 255)"
    },()=>{
        toggleStatus(scriptComponent);
    });
    toggleStatusButton.style.flexShrink="0";
    statusBlock.appendChild(toggleStatusButton);

    const scriptStatusLabelTitle=document.createElement("label");
    scriptStatusLabelTitle.innerText="status :"
    scriptStatusLabelTitle.style.color="rgb(249, 239, 255)";
    scriptStatusLabelTitle.style.flexShrink="0";
    scriptStatusLabelTitle.style.marginLeft="1vw";
    statusBlock.appendChild(scriptStatusLabelTitle);

    const scriptStatusLabel=document.createElement("label");
    scriptStatusLabel.innerText=""
    scriptStatusLabel.style.color="rgb(249, 239, 255)";
    scriptStatusLabel.style.flexShrink="0";
    scriptStatusLabel.style.marginLeft="0.4vw";
    statusBlock.appendChild(scriptStatusLabel);

    scriptComponent.addEventListener("onAdd",()=>{
        const data=getScriptData(scriptComponent);
        if(data!=undefined){
            scriptName.innerText=`name: ${data.name}`
            scriptStatusLabel.innerText=data.status?"ON":"OFF";
            scriptStatusLabel.style.color=data.status?"rgb(181, 255, 181)":"rgb(255, 183, 183)"
            scriptComponent.addEventListener("onStatusToggle",()=>{
                scriptStatusLabel.innerText=data.status?"ON":"OFF";
                scriptStatusLabel.style.color=data.status?"rgb(181, 255, 181)":"rgb(255, 183, 183)"
            });
        }
    });

    function setDynamicDimensions(): void{
        if(innerWidth<960){
            scriptComponent.style.paddingLeft=`${(1*960)/100}px`;
            scriptStatusLabelTitle.style.marginLeft=`${(1*960)/100}px`;
            scriptStatusLabel.style.marginLeft=`${(0.4*960)/100}px`;
        }else{
            scriptComponent.style.paddingLeft="1vw";
            scriptStatusLabelTitle.style.marginLeft="1vw";
            scriptStatusLabel.style.marginLeft="0.4vw";
        }

        if(innerHeight<544){
            scriptComponent.style.paddingTop=`${(3*544)/100}px`;
            statusBlock.style.height=`${(13*544)/100}px`;
        }else{
            scriptComponent.style.paddingTop="3vh";
            statusBlock.style.height="13vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    return scriptComponent;
}

export default ScriptComponent;