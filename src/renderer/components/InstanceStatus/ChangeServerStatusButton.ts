function ChangeServerStatusButton(text: string, color: string, callback: ()=>void): HTMLDivElement{
    const startServerButton=document.createElement("div");
    startServerButton.classList.add("ChangeServerStatusButton");
    startServerButton.classList.add(color);
    startServerButton.innerText=text;
    startServerButton.addEventListener("click",callback);
    return startServerButton;
}

export default ChangeServerStatusButton;