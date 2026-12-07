import { addDatabaseLog, DatabaseLogs } from "../../Stores/DatabaseManagementStore.js";
import StandardBox from "../Common/StandardBox.js";

function OutputBox(): HTMLDivElement{
    const outputBox=StandardBox("60vw","23vh","2px solid rgb(153, 0, 255)","10px",
        `
            linear-gradient(
                135deg,
                rgba(52, 0, 86, 0.103),
                rgba(52, 0, 86, 0.103)
            )
        `,
        {
            text:"output",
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

    const mainZone=StandardBox("59vw","17.82vh","0px solid transparent","10px");
    mainZone.style.flexShrink="0";
    mainZone.style.flexDirection = "column";
    mainZone.style.overflow = "auto";
    mainZone.style.paddingLeft = "1vw";
    mainZone.style.scrollbarWidth = "thin";
    mainZone.style.scrollbarColor = "rgb(153, 0, 255) transparent";
    mainZone.style.color="rgb(240, 215, 255)";
    mainZone.style.fontFamily="arial";
    
    function createLogDomElement(log: string): void{
        const logElement=document.createElement("label");
        logElement.innerText=log;
        logElement.style.flexShrink="0";
        logElement.style.whiteSpace="nowrap";
        mainZone.appendChild(logElement);
    }

    for(const log of DatabaseLogs){
        createLogDomElement(log);
    }

    document.addEventListener("addDatabaseLog",(event: Event)=>{
        if(event instanceof CustomEvent){
            createLogDomElement(event.detail.logText);
        }
    });

    document.addEventListener("onFirstDatabaseLogRemoved",(event: Event)=>{
        const childToRemove=mainZone.children.item(0);
        if(childToRemove!=null)mainZone.removeChild(childToRemove);
    })

    document.addEventListener("onDatabaseLogsClear",(event: Event)=>{
        mainZone.replaceChildren();
    });

    outputBox.appendChild(mainZone);
    return outputBox;
}

export default OutputBox;