import SettingsMenuButton from "./SettingsMenuButton.js";

function SettingsMenu(buttonsMap: Record<string,()=>void>, defaultButton: string): HTMLDivElement{
    const settingsMenu=document.createElement("div");
    settingsMenu.style.width="30vw";
    settingsMenu.style.marginLeft="2vw";
    settingsMenu.style.height="70vh";
    settingsMenu.style.marginTop="14vh";
    settingsMenu.style.marginBottom="14vh";
    settingsMenu.style.border="2px solid rgb(181, 255, 224)";
    settingsMenu.style.borderRadius="15px";
    settingsMenu.style.background=`
        linear-gradient(
            135deg,
            rgba(0, 255, 149, 0.196),
            rgba(0, 255, 149, 0)
        )
    `
    settingsMenu.style.backdropFilter="blur(24px)";
    settingsMenu.style.display="flex";
    settingsMenu.style.flexDirection="column"
    settingsMenu.style.flexShrink="0";
    window.addEventListener("resize",()=>{
        if(window.innerWidth<960){
            settingsMenu.style.width="288px";
            settingsMenu.style.marginLeft="19.200px";
        }else{
            settingsMenu.style.width="30vw";
            settingsMenu.style.marginLeft="2vw";
        }

        if(window.innerHeight<544){
            settingsMenu.style.height="380.797px";
            settingsMenu.style.marginTop="76.160px";
        }else{
            settingsMenu.style.height="70vh";
            settingsMenu.style.marginTop="14vh";
        }
    });

    for(let i in buttonsMap){
        if(buttonsMap[i]!=null){
            const button=SettingsMenuButton(i,i==defaultButton,buttonsMap[i]);
            settingsMenu.appendChild(button);
        }
    }

    return settingsMenu;
}

export default SettingsMenu;