import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";

function FrontendDirectorySetter(): HTMLDivElement{
    const directorySetter=StandardBox("60vw","15vh","2px solid rgb(116, 202, 255)","10px",`
        linear-gradient(
            135deg,
            rgba(0, 157, 255, 0.169),
            rgba(0, 157, 255, 0)
        )
    `);
    directorySetter.style.flexDirection="row";
    directorySetter.style.alignItems="center";
    directorySetter.style.flexShrink="0";

    const inputBar=document.createElement("input");
    inputBar.type="text";
    inputBar.style.flexShrink="0";
    inputBar.style.borderRadius="5px"
    inputBar.style.border="2px solid rgb(116, 202, 255)";
    inputBar.style.backgroundColor="rgba(116, 202, 255, 0.15)"
    inputBar.style.outline="none";
    inputBar.style.color="rgb(209, 237, 255)";

    const updateDirectory=StandardButton({
        width:"15vw",
        height:"5vh",
        border: "2px solid rgb(116, 202, 255)",
        borderRadius: "5px",
        backgroundColor: "linear-gradient(135deg,rgba(0,0,0,0),rgba(0,0,0,0))",
        text: "update directory",
        textColor: "rgb(209, 237, 255)"
    },()=>{});
    updateDirectory.style.flexDirection="0";

    function setDynamicDimensions(): void{
        if(window.innerWidth<960){
            inputBar.style.width="384px";
            inputBar.style.marginLeft="13.92px";
            directorySetter.style.gap="9.6px";
        }else{
            inputBar.style.width="40vw";
            inputBar.style.marginLeft="1.45vw";
            directorySetter.style.gap="1vw";
        }

        if(window.innerHeight<544){
            inputBar.style.height="29.92px";
        }else{
            inputBar.style.height="5.5vh";
        }
    }

    setDynamicDimensions();
    window.addEventListener("resize",setDynamicDimensions);

    directorySetter.appendChild(inputBar);
    directorySetter.appendChild(updateDirectory);
    return directorySetter;
}

export default FrontendDirectorySetter;