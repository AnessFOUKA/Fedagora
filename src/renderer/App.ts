import SettingsMenu from "./components/SettingsMenu.js";

function App(): HTMLDivElement{
    const app=document.createElement("div");
    app.id="App";

    app.appendChild(SettingsMenu({
        "Instance status":()=>{
            console.log("a")
        },
        "Database management":()=>{
            console.log("b")
        },
        "Scripts":()=>{
            console.log("c")
        },
        "Frontend management":()=>{
            console.log("d")
        }
    },"Instance status"));

    return app;
}

export default App;