function ChangeServerStatusButton(text: string, borderColor: string, textColor: string, callback: ()=>void): HTMLDivElement{
    const startServerButton=document.createElement("div");
    startServerButton.style.width="14vw";
    startServerButton.style.height="5vh";
    startServerButton.style.borderRadius="6px"
    startServerButton.style.display="flex";
    startServerButton.style.flexDirection="column";
    startServerButton.style.justifyContent="center";
    startServerButton.style.textAlign="center";
    startServerButton.style.flexShrink="0";
    startServerButton.style.color=textColor;
    startServerButton.style.border=`2px solid ${borderColor}`;

    window.addEventListener("resize",()=>{
        if(window.innerWidth<960){
            startServerButton.style.width="134.391px";
        }else{
            startServerButton.style.width="14vw";
        }

        if(window.innerHeight<544){
            startServerButton.style.height="27.188px";
        }else{
            startServerButton.style.height="5vh";
        }
    })
    startServerButton.innerText=text;
    startServerButton.addEventListener("click",callback);
    return startServerButton;
}

export default ChangeServerStatusButton;