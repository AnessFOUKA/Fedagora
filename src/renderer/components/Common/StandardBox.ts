interface TitleAttributes{
    text: string;
    backgroundColor: string;
    border: string;
    textColor: string;
};

function StandardBox(width: string, height: string, border: string | null=null, borderRadius: string | null=null, boxBackground: string | null=null, titleAttributes: TitleAttributes | null=null): HTMLDivElement{
    const standardBox=document.createElement("div");
    standardBox.style.display="flex";
    standardBox.style.flexDirection="column";
    const title=document.createElement("label");
    if(titleAttributes!=null){
        title.style.display="flex";
        title.style.flexDirection="column";
        title.style.justifyContent="center";
        title.style.textAlign="center";
        title.style.borderBottom=titleAttributes.border;
        title.style.fontFamily="arial";
        title.style.color=titleAttributes.textColor;
        title.style.background=titleAttributes.backgroundColor;
        title.style.flexShrink="0";
        title.innerText=titleAttributes.text;

        standardBox.appendChild(title);
    }
    if(border!=null)standardBox.style.border=border;
    if(borderRadius!=null)standardBox.style.borderRadius=borderRadius;
    if(boxBackground!=null)standardBox.style.background=boxBackground;

    function setDynamicDimensions(): void{
        if(window.innerWidth<960){
            standardBox.style.width=`${(Number(width.match(/[0-9]/g)?.join(""))*960)/100}px`;
        }else{
            standardBox.style.width=width;
        }

        if(window.innerHeight<544){
            standardBox.style.height=`${(Number(height.match(/[0-9]/g)?.join(""))*544)/100}px`;
            title.style.height=`${(5*544)/100}px`
        }else{
            standardBox.style.height=height;
            title.style.height="5vh";
        }
    }
    setDynamicDimensions();

    window.addEventListener("resize",setDynamicDimensions);
    return standardBox;
}

export default StandardBox;