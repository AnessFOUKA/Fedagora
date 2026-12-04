import StandardBox from "../Common/StandardBox.js";

function FrontendStatus(): HTMLDivElement{
    const frontendStatus=StandardBox("60vw","10vh");

    const staticLabel=document.createElement("label");
    staticLabel.innerText="Frontend status: "
    staticLabel.style.color="white"

    const dynamicLabel=document.createElement("label");
    dynamicLabel.innerText="OFF";
    dynamicLabel.style.color="rgb(255, 183, 183)"

    frontendStatus.appendChild(staticLabel);
    frontendStatus.appendChild(dynamicLabel);
    return frontendStatus;
}

export default FrontendStatus;