import StandardBox from "../Common/StandardBox.js";
import SettingsMenuButton from "./SettingsMenuButton.js";

function SettingsMenu(buttonsMap: Record<string,()=>void>, defaultButton: string): HTMLDivElement{
    const settingsMenu=StandardBox("30vw","70vh","2px solid rgb(181, 255, 224)","15px",`
        linear-gradient(
            135deg,
            rgba(0, 255, 149, 0.196),
            rgba(0, 255, 149, 0)
        )
    `);
    settingsMenu.style.marginLeft="2vw";
    settingsMenu.style.marginTop="14vh";
    settingsMenu.style.marginBottom="14vh";
    settingsMenu.style.backdropFilter="blur(24px)";
    settingsMenu.style.flexShrink="0";
    function setDynamicDimensions(): void{
        if(window.innerWidth<960){
            settingsMenu.style.marginLeft="19.200px";
        }else{
            settingsMenu.style.marginLeft="2vw";
        }

        if(window.innerHeight<544){
            settingsMenu.style.marginTop="76.160px";
        }else{
            settingsMenu.style.marginTop="14vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    for(let i in buttonsMap){
        if(buttonsMap[i]!=null){
            const button=SettingsMenuButton(i,i==defaultButton,buttonsMap[i]);
            settingsMenu.appendChild(button);
        }
    }

    return settingsMenu;
}

export default SettingsMenu;