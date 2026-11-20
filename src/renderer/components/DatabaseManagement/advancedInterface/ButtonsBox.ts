import StandardBox from "../../Common/StandardBox.js";
import StandardButton from "../../Common/StandardButton.js";

function ButtonsBox(): HTMLDivElement{
    const buttonsBox=StandardBox("60vw","20vh","2px solid rgb(255, 0, 217)","10px",`
        linear-gradient(
            135deg,
            rgba(255, 0, 217, 0.26),
            rgba(255, 0, 217, 0)
        )
    `);
    buttonsBox.style.flexDirection="row";

    let buttons: Record<string, ()=>void>={
        "execute query":()=>{
            console.log("aaa")
        },
        "clear output box":()=>{}
    }

    for(let buttonTitle in buttons){
        if(buttons[buttonTitle]!=null){
            const button=StandardButton({
                width:"20vw",
                height:"8vh",
                border:"2px solid rgb(255, 0, 217)",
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