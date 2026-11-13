import InstanceStatus from "./components/InstanceStatus/InstanceStatus.js";
import SettingsMenu from "./components/SettingsMenu/SettingsMenu.js";

function App(): HTMLDivElement{
    const app=document.createElement("div");
    app.id="App";

    const settingBox=document.createElement("div");

    app.appendChild(SettingsMenu({
        "Instance status":()=>{
            settingBox.replaceChildren(InstanceStatus());
        },
        "Database management":()=>{
            console.log("aaa")
            const elt=document.createElement("label");
            elt.innerText="b"
            settingBox.replaceChildren(elt);
        },
        "Scripts":()=>{
            console.log("aaa")
            const elt=document.createElement("label");
            elt.innerText="c"
            settingBox.replaceChildren(elt);
        },
        "Frontend management":()=>{
            console.log("aaa")
            const elt=document.createElement("label");
            elt.innerText="d"
            settingBox.replaceChildren(elt);
        }
    },"Instance status"));

    app.appendChild(settingBox);

    return app;
}

export default App;