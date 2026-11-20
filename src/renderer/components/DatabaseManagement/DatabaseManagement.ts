import StandardBox from "../Common/StandardBox.js";
import ButtonsBox from "./advancedInterface/ButtonsBox.js";
import InputBox from "./advancedInterface/inputBox.js";
import OutputBox from "./advancedInterface/OutputBox.js";

type InterfaceMode="easy" | "advanced";

function DatabaseManagement(): HTMLDivElement{
    const databaseManagement=StandardBox("60vw","70vh","2px solid rgb(0,0,0,0)","0px");
    databaseManagement.style.marginLeft="2vw";
    databaseManagement.style.marginTop="14vh";
    databaseManagement.style.marginBottom="14vh";
    databaseManagement.style.justifyContent="center";

    function setInterfaceMode(interfaceMode: InterfaceMode): void{
        if(interfaceMode=="advanced"){
            databaseManagement.style.display="flex";
            databaseManagement.style.flexDirection="column";
            databaseManagement.style.gap="1vh";
            databaseManagement.appendChild(OutputBox());
            databaseManagement.appendChild(InputBox());
            databaseManagement.appendChild(ButtonsBox());
        }else{

        }
    }

    function setDynamicDimensions(): void{
        if(innerWidth<960){
            databaseManagement.style.marginLeft="19.200px";
        }else{
            databaseManagement.style.marginLeft="2vw";
        }

        if(innerHeight<544){
            databaseManagement.style.marginTop="76.160px";
            databaseManagement.style.marginBottom="76.160px";
            databaseManagement.style.gap="5.44px";
        }else{
            databaseManagement.style.marginTop="14vh";
            databaseManagement.style.marginBottom="14vh";
            databaseManagement.style.gap="1vh";
        }
    }

    setInterfaceMode("advanced");
    setDynamicDimensions();

    window.addEventListener("resize",setDynamicDimensions);

    return databaseManagement;
}

export default DatabaseManagement;