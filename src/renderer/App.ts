import InstanceStatus from "./components/InstanceStatus/InstanceStatus.js";
import SettingsMenu from "./components/SettingsMenu/SettingsMenu.js";

function App(): HTMLDivElement{
    const app=document.createElement("div");
    app.style.width="100vw";
    app.style.height="100vh";
    app.style.background=`
        linear-gradient(
            135deg,
            rgb(42, 42, 42),
            rgb(0, 0, 0)
        )
    `;
    app.style.backdropFilter="blur(24px)";
    app.style.display="flex";

    window.addEventListener("resize",()=>{
        if(window.innerWidth<960){
            app.style.width="960px";
        }else{
            app.style.width="100vw";
        }

        if(window.innerHeight<544){
            app.style.height="544px";
        }else{
            app.style.height="100vh";
        }
    })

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