import StandardBox from "./StandardBox.js";

interface ButtonGraphicAttributes{
    width: string;
    height: string;
    border: string;
    borderRadius: string;
    backgroundColor: string;
    text: string;
    textColor: string;
};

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