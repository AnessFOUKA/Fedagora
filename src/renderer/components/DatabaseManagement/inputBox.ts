import { DatabaseQuery, setDatabaseQuery } from "../../Stores/DatabaseManagementStore.js";
import StandardBox from "../Common/StandardBox.js";

function InputBox(): HTMLDivElement{
    const inputBox=StandardBox("60vw","23vh","2px solid rgb(255, 211, 124)","10px",
        `
            linear-gradient(
                0deg,
                rgba(255, 170, 0, 0.03),
                rgba(255, 170, 0, 0.03)
            )   
        `,
        {
            text:"input",
            textColor:"rgb(255, 255, 242)",
            backgroundColor:`
                linear-gradient(
                    135deg,
                    rgba(255, 170, 0, 0.169),
                    rgba(255, 170, 0, 0)
                )
            `,
            border:"2px solid rgb(255, 211, 124)"
        }
    );

    const mainZone=document.createElement("textarea");
    mainZone.style.backgroundColor="transparent"
    mainZone.style.borderRadius="10px",
    mainZone.style.borderTopLeftRadius="0px";
    mainZone.style.borderTopRightRadius="0px";
    mainZone.style.outline="none";
    mainZone.style.color="rgb(255, 255, 242)"
    mainZone.style.border="0px solid black"
    mainZone.style.scrollbarWidth = "thin";
    mainZone.style.scrollbarColor = "rgb(255, 211, 124) transparent";
    mainZone.style.flexShrink="0";
    mainZone.value=DatabaseQuery;
    mainZone.addEventListener("input",(ev: InputEvent)=>{
        setDatabaseQuery(mainZone.value);
    });

    function setDynamicDimensions(): void{
        if(window.innerHeight<544){
            mainZone.style.height="96.9408px";
        }else{
            mainZone.style.height="17.82vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions)
    inputBox.appendChild(mainZone);
    return inputBox;
}

export default InputBox;