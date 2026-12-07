import { logs } from "../../Stores/InstanceStatusStore.js";
import StandardBox from "../Common/StandardBox.js";

function LogsBox(): HTMLDivElement{
    const logsBox=StandardBox("59vw","30vh","2px solid rgb(153, 0, 255)","10px",
        `
            linear-gradient(
                135deg,
                rgba(52, 0, 86, 0.103),
                rgba(52, 0, 86, 0.103)
            )
        `,
        {
            text:"Logs",
            textColor:"rgb(240, 215, 255)",
            backgroundColor:`
                linear-gradient(
                    135deg,
                    rgba(153, 0, 255, 0.458),
                    rgba(153, 0, 255, 0)
                )
            `,
            border:"2px solid rgb(153, 0, 255)"
        }
    );

    const logsElement=StandardBox("58vw","25vh","0px solid rgba(0,0,0,0)","10px",`
        linear-gradient(
            135deg,
            rgba(0,0,0,0),
            rgba(0,0,0,0)
        )
    `);
    logsElement.style.flexDirection = "column";
    logsElement.style.overflow = "auto";
    logsElement.style.paddingLeft = "1vw";
    logsElement.style.scrollbarWidth = "thin";
    logsElement.style.scrollbarColor = "rgb(153, 0, 255) transparent";
    logsElement.style.color="rgb(240, 215, 255)";
    logsElement.style.fontFamily="arial";

    function createLogDomElement(log: string): void{
        const logElement=document.createElement("label");
        logElement.innerText=log;
        logElement.style.flexShrink="0";
        logsElement.appendChild(logElement);
    }

    for(const log of logs){
        createLogDomElement(log);
    }

    document.addEventListener("addLog",(event: Event)=>{
        if(event instanceof CustomEvent){
            createLogDomElement(event.detail.logText);
        }
    });

    document.addEventListener("onFirstLogRemoved",(event: Event)=>{
        const childToRemove=logsElement.children.item(0);
        if(childToRemove!=null)logsElement.removeChild(childToRemove);
    })

    logsBox.appendChild(logsElement);
    
    return logsBox;
}

export default LogsBox;