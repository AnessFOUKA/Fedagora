import { addScript } from "../../Stores/ScriptsListStore.js";
import StandardBox from "../Common/StandardBox.js";
import ScriptComponent from "./ScriptComponent.js";
function ScriptsList(): HTMLDivElement{
    const scriptsList=StandardBox("60vw","50vh","2px solid rgb(153, 0, 255)","10px","linear-gradient(135deg,rgba(52, 0, 86, 0.103),rgba(52, 0, 86, 0.103))",{
        text: "scripts",
        backgroundColor: "linear-gradient(135deg,rgba(153, 0, 255, 0.458),rgba(153, 0, 255, 0))",
        border: "2px solid rgb(153, 0, 255)",
        textColor: "rgb(240, 215, 255)"
    });
    scriptsList.style.flexShrink="0";

    const mainZone=StandardBox("60vw","45vh");
    mainZone.style.overflowY="auto";
    mainZone.style.overflowX="hidden"
    mainZone.style.scrollbarWidth="thin";
    mainZone.style.scrollbarColor="rgb(153, 0, 255) transparent"

    document.addEventListener("onScriptComponentAdded",(event)=>{
        if(event instanceof CustomEvent){
            mainZone.appendChild(event.detail.dom);
        }
    });

    scriptsList.appendChild(mainZone);
    return scriptsList;
}

export default ScriptsList;