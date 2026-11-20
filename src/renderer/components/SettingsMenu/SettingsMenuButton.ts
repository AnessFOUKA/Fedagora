import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";

function SettingsMenuButton(name: string, defaultButton:boolean, callback: ()=>void): HTMLDivElement{
    const settingsMenuButton=StandardButton({
        width:"30vw",
        height:"15vh",
        border:"none",
        borderRadius:"0px",
        backgroundColor:`
            linear-gradient(
                135deg,
                rgba(0,0,0,0),
                rgba(0,0,0,0)
            )
        `,
        text:name,
        textColor:defaultButton?"rgb(0, 255, 149)":"rgb(192, 255, 229)"
    },()=>{
        callback();
        const settingsMenuButtonClicked=document.getElementById("SettingsMenuButtonClicked");
        if(settingsMenuButtonClicked!=null){
            settingsMenuButtonClicked.id="";
            settingsMenuButtonClicked.style.color="rgb(192, 255, 229)";
            settingsMenuButton.id="SettingsMenuButtonClicked";
            settingsMenuButton.style.color="rgb(0, 255, 149)";
        }
    });
    settingsMenuButton.id=defaultButton?"SettingsMenuButtonClicked":"";
    settingsMenuButton.style.fontFamily="arial";
    settingsMenuButton.style.fontSize="25px";
    settingsMenuButton.style.paddingLeft="2vw";
    settingsMenuButton.style.justifyContent="center";
    settingsMenuButton.style.textAlign="left";
    settingsMenuButton.style.flexShrink="0";

    function setDynamicDimensions(){
        if(window.innerWidth<960){
            settingsMenuButton.style.paddingLeft="19.2px";
        }else{
            settingsMenuButton.style.paddingLeft="2vw";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    if(defaultButton)callback();

    return settingsMenuButton;
}

export default SettingsMenuButton;