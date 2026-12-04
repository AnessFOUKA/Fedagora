import StandardBox from "../Common/StandardBox.js";

function OutputBox(): HTMLDivElement{
    const outputBox=StandardBox("60vw","23vh","2px solid rgb(153, 0, 255)","10px",
        `
            linear-gradient(
                135deg,
                rgba(52, 0, 86, 0.103),
                rgba(52, 0, 86, 0.103)
            )
        `,
        {
            text:"output",
            textColor:"rgb(240, 215, 255)",
            backgroundColor:`
                linear-gradient(
                    135deg,
                    rgba(153, 0, 255, 0.458),
                    rgba(153, 0, 255, 0)
                )
            `,
            border:"2px solid rgb(153, 0, 255)"
        }
    );

    const mainZone=StandardBox("60vw","17.82vh","0px solid transparent","10px");
    mainZone.style.flexShrink="0";
    
    outputBox.appendChild(mainZone);
    return outputBox;
}

export default OutputBox;