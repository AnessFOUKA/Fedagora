import type { ButtonGraphicAttributes } from "../../types.js";
import StandardBox from "./StandardBox.js";

function StandardButton(buttonGraphicAttributes: ButtonGraphicAttributes, callback:()=>void): HTMLDivElement{
    const standardButton=StandardBox(buttonGraphicAttributes.width,buttonGraphicAttributes.height,buttonGraphicAttributes.border,buttonGraphicAttributes.borderRadius,buttonGraphicAttributes.backgroundColor);
    standardButton.style.justifyContent="center";
    standardButton.style.textAlign="center";
    standardButton.innerText=buttonGraphicAttributes.text;
    standardButton.style.color=buttonGraphicAttributes.textColor;
    standardButton.style.fontFamily="arial";
    standardButton.addEventListener("click",callback);
    return standardButton;
}

export default StandardButton;