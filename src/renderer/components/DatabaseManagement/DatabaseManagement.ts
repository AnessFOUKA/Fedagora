import StandardBox from "../Common/StandardBox.js";
import ButtonsBox from "./ButtonsBox.js";
import InputBox from "./inputBox.js";
import OutputBox from "./OutputBox.js";

function DatabaseManagement(): HTMLDivElement{
    const databaseManagement=StandardBox("60vw","70vh","2px solid rgb(0,0,0,0)","0px");
    databaseManagement.style.marginLeft="2vw";
    databaseManagement.style.marginTop="14vh";
    databaseManagement.style.marginBottom="14vh";
    databaseManagement.style.justifyContent="center";
    databaseManagement.style.gap="1vh";
    databaseManagement.appendChild(OutputBox());
    databaseManagement.appendChild(InputBox());
    databaseManagement.appendChild(ButtonsBox());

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

    setDynamicDimensions();

    window.addEventListener("resize",setDynamicDimensions);

    return databaseManagement;
}

export default DatabaseManagement;