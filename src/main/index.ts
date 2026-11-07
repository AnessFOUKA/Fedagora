import { BrowserWindow, app, Menu } from "electron"

function createWindow(): void{
    const win=new BrowserWindow({
        width:960,
        height:544,
        webPreferences:{
            preload:"./src/preload/preload.js"
        }
    });

    Menu.setApplicationMenu(null);

    win.webContents.openDevTools();

    win.loadFile("./src/renderer/index.html");
}

async function startApplication(): Promise<void>{
    await app.whenReady();
    createWindow();
}

startApplication();