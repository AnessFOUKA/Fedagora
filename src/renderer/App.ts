import StandardBox from "./components/Common/StandardBox.js";
import DatabaseManagement from "./components/DatabaseManagement/DatabaseManagement.js";
import FrontendManagement from "./components/FrontendManagement/FrontendManagement.js";
import InstanceStatus from "./components/InstanceStatus/InstanceStatus.js";
import ScriptComponent from "./components/ScriptsManagement/ScriptComponent.js";
import ScriptsManagement from "./components/ScriptsManagement/ScriptsManagement.js";
import SettingsMenu from "./components/SettingsMenu/SettingsMenu.js";
import { addScript, clearScriptsList, getScripts } from "./Stores/ScriptsListStore.js";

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

    const components=[InstanceStatus(),DatabaseManagement(),ScriptsManagement(),FrontendManagement()]

    getScripts(ScriptComponent);

    app.appendChild(SettingsMenu({
        "Instance status":()=>{
            const component=components[0];
            if(component!=undefined)settingBox.replaceChildren(component);
        },
        "Database management":()=>{
            const component=components[1];
            if(component!=undefined)settingBox.replaceChildren(component);
        },
        "Scripts management":()=>{
            const component=components[2];
            if(component!=undefined)settingBox.replaceChildren(component);
        },
        "Frontend management":()=>{
            const component=components[3];
            if(component!=undefined)settingBox.replaceChildren(component);
        }
    },"Instance status"));

    app.appendChild(settingBox);

    return app;
}

export default App;