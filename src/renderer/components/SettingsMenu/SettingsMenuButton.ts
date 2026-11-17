function SettingsMenuButton(name: string, defaultButton:boolean, callback: ()=>void): HTMLDivElement{
    const settingsMenuButton=document.createElement("div");
    settingsMenuButton.innerText=name;

    settingsMenuButton.style.color=defaultButton?"rgb(0, 255, 149)":"rgb(192, 255, 229)";
    settingsMenuButton.id=defaultButton?"SettingsMenuButtonClicked":"";
    settingsMenuButton.style.fontFamily="arial";
    settingsMenuButton.style.fontSize="25px";
    settingsMenuButton.style.paddingLeft="2vw";
    settingsMenuButton.style.display="flex";
    settingsMenuButton.style.flexDirection="column";
    settingsMenuButton.style.justifyContent="center";
    settingsMenuButton.style.height="15vh";
    settingsMenuButton.style.flexShrink="0";

    window.addEventListener("resize",()=>{
        console.log(window.innerWidth);
        console.log(window.innerHeight);
        if(window.innerHeight<544){
            settingsMenuButton.style.height="81.594px";
        }else{
            settingsMenuButton.style.height="15vh";
        }

        if(window.innerWidth<960){
            settingsMenuButton.style.paddingLeft="19.2px";
        }else{
            settingsMenuButton.style.paddingLeft="2vw";
        }
    });

    if(defaultButton)callback();
    settingsMenuButton.addEventListener("click",callback);
    settingsMenuButton.addEventListener("click",()=>{
        const settingsMenuButtonClicked=document.getElementById("SettingsMenuButtonClicked");
        if(settingsMenuButtonClicked!=null){
            settingsMenuButtonClicked.id="";
            settingsMenuButtonClicked.style.color="rgb(192, 255, 229)";
            settingsMenuButton.id="SettingsMenuButtonClicked";
            settingsMenuButton.style.color="rgb(0, 255, 149)";
        }
    })

    return settingsMenuButton;
}

export default SettingsMenuButton;