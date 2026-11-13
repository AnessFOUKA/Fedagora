import SettingsMenuButton from "./SettingsMenuButton.js";

function SettingsMenu(buttonsMap: Record<string,()=>void>, defaultButton: string): HTMLDivElement{
    const settingsMenu=document.createElement("div");
    settingsMenu.id="SettingsMenu"

    for(let i in buttonsMap){
        if(buttonsMap[i]!=null){
            const button=SettingsMenuButton(i,buttonsMap[i]);
            if(i==defaultButton){
                button.id="SettingsMenuButtonClicked";
                buttonsMap[i]();

            }
            settingsMenu.appendChild(button);
        }
    }

    return settingsMenu;
}

export default SettingsMenu;