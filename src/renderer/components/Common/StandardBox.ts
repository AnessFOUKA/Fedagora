function StandardBox(width: string, height: string, border: string, borderRadius: string): HTMLDivElement{
    const standardBox=document.createElement("div");
    standardBox.style.width=width;
    standardBox.style.height=height;
    standardBox.style.border=border;
    standardBox.style.borderRadius=borderRadius;
    return standardBox;
}

export default StandardBox;