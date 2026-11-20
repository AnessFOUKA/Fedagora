import StandardBox from "../../Common/StandardBox.js";

function OutputBox(): HTMLDivElement{
    const outputBox=StandardBox("60vw","23vh","2px solid rgb(251, 255, 0)","10px",
        `
            linear-gradient(
                0deg,
                rgba(88, 89, 0, 0.46),
                rgba(88, 89, 0, 0.46)
            )   
        `,
        {
            text:"output",
            textColor:"rgb(255, 255, 242)",
            backgroundColor:`
                linear-gradient(
                    135deg,
                    rgba(251, 255, 0, 0.458),
                    rgba(251, 255, 0, 0)
                )
            `,
            border:"2px solid rgb(251, 255, 0)"
        }
    );

    const mainZone=StandardBox("60vw","17.82vh","0px solid transparent","10px");
    mainZone.style.flexShrink="0";
    
    outputBox.appendChild(mainZone);
    return outputBox;
}

export default OutputBox;