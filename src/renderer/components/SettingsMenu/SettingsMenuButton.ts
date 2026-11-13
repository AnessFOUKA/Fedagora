function SettingsMenuButton(name: string, callback: ()=>void): HTMLDivElement{
    const settingsMenuButton=document.createElement("div");
    settingsMenuButton.classList.add("SettingsMenuButton");
    settingsMenuButton.innerText=name;
    settingsMenuButton.addEventListener("click",callback);
    settingsMenuButton.addEventListener("click",()=>{
        const settingsMenuButtonClicked=document.getElementById("SettingsMenuButtonClicked");
        if(settingsMenuButtonClicked!=null){
            settingsMenuButtonClicked.id="";
            settingsMenuButton.id="SettingsMenuButtonClicked";
        }
    })

    return settingsMenuButton;
}

export default SettingsMenuButton;