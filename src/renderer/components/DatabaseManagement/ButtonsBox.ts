import { addDatabaseLog, clearDatabaseLogs, DatabaseQuery, DatabaseRequestPending, setDatabaseRequestPending } from "../../Stores/DatabaseManagementStore.js";
import StandardBox from "../Common/StandardBox.js";
import StandardButton from "../Common/StandardButton.js";

function ButtonsBox(): HTMLDivElement{
    const buttonsBox=StandardBox("60vw","20vh","2px solid rgb(116, 202, 255)","10px",`
        linear-gradient(
            135deg,
            rgba(0, 157, 255, 0.169),
            rgba(0, 157, 255, 0)
        )
    `);
    buttonsBox.style.flexDirection="row";
    let buttons: Record<string, ()=>void>={
        "execute query":async ()=>{
            if(!DatabaseRequestPending){
                setDatabaseRequestPending(true);
                const request=await fetch("http://127.0.0.1:8000/DatabaseRoute/query",{
                    method:"post",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify({
                        instruction:DatabaseQuery
                    })
                });
                
                const response=await request.json();
                addDatabaseLog(JSON.stringify(response.status));
                setDatabaseRequestPending(false);
            }
        },
        "clear output box":()=>{
            clearDatabaseLogs();
        }
    }

    for(let buttonTitle in buttons){
        if(buttons[buttonTitle]!=null){
            const button=StandardButton({
                width:"20vw",
                height:"8vh",
                border:"2px solid rgb(116, 202, 255)",
                borderRadius:"10px",
                backgroundColor:`
                    linear-gradient(
                        135deg,
                        rgba(0,0,0,0),
                        rgba(0,0,0,0)
                    )
                `,
                text:buttonTitle,
                textColor:"rgba(255,255,255,1)"
            },buttons[buttonTitle]);
            button.style.flexShrink="0";
            buttonsBox.appendChild(button);
        }
    }

    buttonsBox.style.alignItems="center";
    buttonsBox.style.justifyContent="center";
    buttonsBox.style.gap="1vw";
    buttonsBox.style.flexShrink="0";
    return buttonsBox;
}

export default ButtonsBox;