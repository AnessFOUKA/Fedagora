function LogsBox(): HTMLDivElement{
    const logsBox=document.createElement("div");
    logsBox.style.width="59vw";
    logsBox.style.height="30vh";
    logsBox.style.border="2px solid rgb(153, 0, 255)";
    logsBox.style.borderRadius="10px";
    logsBox.style.display="flex";
    logsBox.style.flexDirection="column";
    logsBox.style.fontFamily="arial";
    logsBox.style.color="rgb(240, 215, 255)";

    const boxName=document.createElement("label");
    boxName.style.width="59vw";
    boxName.style.height="5vh";
    boxName.style.borderBottom="2px solid rgb(153, 0, 255)";
    boxName.style.background=`
        linear-gradient(
            135deg,
            rgba(153, 0, 255, 0.458),
            rgba(153, 0, 255, 0)
        )
    `;
    boxName.style.textAlign="center";
    boxName.style.display="flex";
    boxName.style.flexDirection="column";
    boxName.style.justifyContent="center";
    boxName.innerText="Logs";

    const logsElement=document.createElement("div");
    logsElement.style.backgroundColor = "rgba(52, 0, 86, 0.103)";
    logsElement.style.width = "58vw";
    logsElement.style.height = "25vh";
    logsElement.style.display = "flex";
    logsElement.style.flexDirection = "column-reverse";
    logsElement.style.overflow = "auto";
    logsElement.style.paddingLeft = "1vw";
    logsElement.style.scrollbarWidth = "thin";
    logsElement.style.scrollbarColor = "rgb(153, 0, 255) transparent";
    logsElement.style.borderRadius = "10px";

    window.addEventListener("resize",()=>{
        if(window.innerWidth<960){
            logsBox.style.width="566.391px";
            boxName.style.width="566.391px";
            logsElement.style.width = "556.797px";
        }else{
            logsBox.style.width="59vw";
            boxName.style.width="59vw"
            logsElement.style.width = "58vw";
        }

        if(window.innerHeight<544){
            logsBox.style.height="163.188px";
            boxName.style.height="26.859px";
            logsElement.style.height = "145.578px";
        }else{
            logsBox.style.height="30vh";
            boxName.style.height="5vh";
            logsElement.style.height = "25vh";
        }
    })

    function writeLog(log: string): void{
        const logElement=document.createElement("label");
        logElement.innerText=log;
        logElement.style.flexShrink="0";
        logsElement.appendChild(logElement);
    }   

    logsBox.appendChild(boxName);
    logsBox.appendChild(logsElement);
    
    return logsBox;
}

export default LogsBox;