import LogsBox from "./LogsBox.js";
import serverStatusTab from "./serverStatusTab.js";

function InstanceStatus(): HTMLDivElement{
    const instanceStatus=document.createElement("div");

    instanceStatus.style.width="60vw";
    instanceStatus.style.height="70vh";
    instanceStatus.style.marginLeft="2vw";
    instanceStatus.style.marginTop="14vh";
    instanceStatus.style.marginBottom="14vh";
    instanceStatus.style.border="2px solid rgb(0,0,0,0)";
    instanceStatus.style.display="flex";
    instanceStatus.style.flexDirection="column";
    instanceStatus.style.gap="1vh";
    instanceStatus.style.justifyContent="center";

    window.addEventListener("resize",()=>{
        if(window.innerWidth<960){
            instanceStatus.style.width="576px";
            instanceStatus.style.marginLeft="19.2px";
        }else{
            instanceStatus.style.width="60vw";
            instanceStatus.style.marginLeft="2vw";
        }

        if(window.innerHeight<544){
            instanceStatus.style.height="380.797px";
            instanceStatus.style.marginTop="76.160px";
            instanceStatus.style.marginBottom="76.160px";
            instanceStatus.style.gap="5.44px";
        }else{
            instanceStatus.style.height="70vh";
            instanceStatus.style.marginTop="14vh";
            instanceStatus.style.marginBottom="14vh";
            instanceStatus.style.gap="1vh";
        }
    })

    instanceStatus.appendChild(serverStatusTab("Websocket API","rgb(255, 211, 124)",`
            linear-gradient(
                135deg,
                rgba(255, 170, 0, 0.169),
                rgba(255, 170, 0, 0)
            )
        `,"rgb(255, 239, 208)",()=>{
        console.log("aa");
    }));
    instanceStatus.appendChild(serverStatusTab("REST API","rgb(116, 202, 255)",`
            linear-gradient(
                135deg,
                rgba(0, 157, 255, 0.169),
                rgba(0, 157, 255, 0)
            )
        `,"rgb(209, 237, 255)",()=>{
        console.log("bb");
    }));
    instanceStatus.appendChild(LogsBox());
    return instanceStatus;
}

export default InstanceStatus;