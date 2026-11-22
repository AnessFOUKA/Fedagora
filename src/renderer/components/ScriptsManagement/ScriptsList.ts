import StandardBox from "../Common/StandardBox.js";

function ScriptsList(): HTMLDivElement{
    const scriptsList=StandardBox("60vw","30vh","2px solid rgb(255, 119, 0)","10px","linear-gradient(135deg,rgba(255, 119, 0, 0.22),rgba(255, 119, 0, 0.22))",{
        text: "scripts",
        backgroundColor: "linear-gradient(135deg,rgba(255, 119, 0, 0.5),rgba(255, 119, 0, 0.12))",
        border: "2px solid rgb(255, 119, 0)",
        textColor: "rgb(255, 242, 231)"
    });
    scriptsList.style.flexShrink="0";
    return scriptsList;
}

export default ScriptsList;