import StandardBox from "./components/Common/StandardBox.js";
import DatabaseManagement from "./components/DatabaseManagement/DatabaseManagement.js";
import InstanceStatus from "./components/InstanceStatus/InstanceStatus.js";
import SettingsMenu from "./components/SettingsMenu/SettingsMenu.js";

function App(): HTMLDivElement{
    const app=StandardBox("100vw","100vh","none","0px",`
        linear-gradient(
            135deg,
            rgb(42, 42, 42),
            rgb(0, 0, 0)
        )
    `);
    app.style.backdropFilter="blur(24px)";
    app.style.flexDirection="row";

    const settingBox=document.createElement("div");

    app.appendChild(SettingsMenu({
        "Instance status":()=>{
            settingBox.replaceChildren(InstanceStatus());
        },
        "Database management":()=>{
            settingBox.replaceChildren(DatabaseManagement());
        },
        "Scripts management":()=>{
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