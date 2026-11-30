import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";
import DirectorySetter from "./ScriptsDirectorySetter.js";
import ScriptsList from "./ScriptsList.js";

declare global{
    interface Window{
        IpcAPI:{}
    }
}

function ScriptsManagement(): HTMLDivElement{
    const scriptsManagement=StandardBox("60vw","70vh","2px solid rgb(0,0,0,0)","0px");
    scriptsManagement.style.fontFamily="arial";
    scriptsManagement.style.marginLeft="2vw";
    scriptsManagement.style.marginTop="14vh";
    scriptsManagement.style.marginBottom="14vh";
    scriptsManagement.style.gap="1vh";
    scriptsManagement.style.justifyContent="center";


    function setDynamicDimensions(): void{
        if(innerWidth<960){
            scriptsManagement.style.marginLeft="19.200px";
        }else{
            scriptsManagement.style.marginLeft="2vw";
        }

        if(innerHeight<544){
            scriptsManagement.style.marginTop="76.160px";
            scriptsManagement.style.marginBottom="76.160px";
            scriptsManagement.style.gap="5.44px";
        }else{
            scriptsManagement.style.marginTop="14vh";
            scriptsManagement.style.marginBottom="14vh";
            scriptsManagement.style.gap="1vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    const data={
        scriptsDirectoryPath:"aaa"
    }

    const scriptsDirectoryLabel=document.createElement("label");
    scriptsDirectoryLabel.innerText=`scripts directory: ${data.scriptsDirectoryPath}`;
    scriptsDirectoryLabel.style.flexShrink="0";
    scriptsDirectoryLabel.style.color="white";

    const updateScriptsButton=StandardButton({
        width:"60vw",
        height:"10vh",
        border: "2px solid rgb(191, 0, 255)",
        borderRadius: "10px",
        backgroundColor: "linear-gradient(135deg,rgba(191, 0, 255, 0.458),rgba(191, 0, 255, 0))",
        text: "update scripts",
        textColor: "rgb(249, 238, 255)"
    },()=>{
        window
    });
    updateScriptsButton.style.flexShrink="0";

    scriptsManagement.appendChild(scriptsDirectoryLabel);
    scriptsManagement.appendChild(DirectorySetter());
    scriptsManagement.appendChild(ScriptsList());
    scriptsManagement.appendChild(updateScriptsButton);
    return scriptsManagement;
}

export default ScriptsManagement;