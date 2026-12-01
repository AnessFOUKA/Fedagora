import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";

function ChangeServerStatusButton(text: string, borderColor: string, textColor: string, callback: (...args: any)=>void): HTMLDivElement{
    const startServerButton=StandardButton({
        width:"14vw",
        height:"5vh",
        border: `2px solid ${borderColor}`,
        borderRadius:"6px",
        backgroundColor: `
            linear-gradient(
                135deg,
                rgba(0,0,0,0),
                rgba(0,0,0,0)
            )
        `,
        text:text,
        textColor:textColor
    },callback);
    startServerButton.style.flexShrink="0";

    return startServerButton;
}

export default ChangeServerStatusButton;