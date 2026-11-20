import StandardBox from "../../Common/StandardBox.js";

function InputBox(): HTMLDivElement{
    const inputBox=StandardBox("60vw","23vh","2px solid rgb(255, 166, 0)","10px",
        `
            linear-gradient(
                0deg,
                rgba(83, 54, 0, 0.46),
                rgba(83, 54, 0, 0.46)
            )   
        `,
        {
            text:"input",
            textColor:"rgb(255, 255, 242)",
            backgroundColor:`
                linear-gradient(
                    135deg,
                    rgba(255, 166, 0, 0.458),
                    rgba(255, 166, 0, 0)
                )
            `,
            border:"2px solid rgb(255, 166, 0)"
        }
    );

    const mainZone=document.createElement("textarea");
    mainZone.style.backgroundColor="transparent"
    mainZone.style.borderRadius="10px",
    mainZone.style.borderTopLeftRadius="0px";
    mainZone.style.borderTopRightRadius="0px";
    mainZone.style.outline="none";
    mainZone.style.color="rgb(255, 255, 242)"
    mainZone.style.flexShrink="0";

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