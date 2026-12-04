import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";
import FrontendDirectorySetter from "./FrontendDirectorySetter.js";
import FrontendStatus from "./FrontendStatus.js";

function FrontendManagement(): HTMLDivElement{
    const frontendManagement=StandardBox("60vw","70vh","2px solid rgba(0,0,0,0)","0px");
    frontendManagement.style.fontFamily="arial";
    frontendManagement.style.marginLeft="2vw";
    frontendManagement.style.marginTop="14vh";
    frontendManagement.style.marginBottom="14vh";
    frontendManagement.style.gap="1vh";

    const data={
        frontendDirectoryPath:"/test"
    };

    const frontendDirectoryPathLabel=document.createElement("label");
    frontendDirectoryPathLabel.innerText=`frontend directory path: ${data.frontendDirectoryPath}`;
    frontendDirectoryPathLabel.style.flexShrink="0";
    frontendDirectoryPathLabel.style.color="white";

    const frontendEnablerButton=StandardButton({
        width:"30vw",
        height:"10vh",
        border:"2px solid  rgb(255, 211, 124)",
        borderRadius:"5px",
        backgroundColor:"linear-gradient(135deg,rgba(255, 170, 0, 0.169),rgba(255, 170, 0, 0))",
        text:"enable",
        textColor:"rgb(255, 254, 234)"
    },()=>{});
    frontendEnablerButton.style.flexShrink="0";

    const frontendStatus=FrontendStatus();
    frontendStatus.style.flexShrink="0";

    function setDynamicDimensions(): void{
        if(innerWidth<960){
            frontendManagement.style.marginLeft="19.200px";
        }else{
            frontendManagement.style.marginLeft="2vw";
        }

        if(innerHeight<544){
            frontendManagement.style.marginTop="76.160px";
            frontendManagement.style.marginBottom="76.160px";
            frontendManagement.style.gap="5.44px";
        }else{
            frontendManagement.style.marginTop="14vh";
            frontendManagement.style.marginBottom="14vh";
            frontendManagement.style.gap="1vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    frontendManagement.appendChild(frontendDirectoryPathLabel);
    frontendManagement.appendChild(FrontendDirectorySetter());
    frontendManagement.appendChild(frontendEnablerButton);
    frontendManagement.appendChild(frontendStatus);
    return frontendManagement;
}

export default FrontendManagement;