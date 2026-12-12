export interface ScriptData{
    name: string,
    status: boolean
}

let scripts: Map<HTMLDivElement, ScriptData>=new Map<HTMLDivElement,ScriptData>();

export function addScript(scriptData: ScriptData, dom: HTMLDivElement): void{
    scripts.set(dom,scriptData);
    dom.dispatchEvent(new CustomEvent("onAdd"));
    document.dispatchEvent(new CustomEvent("onScriptComponentAdded",{
        detail:{
            dom:dom
        }
    }));
}

export function getScriptData(dom: HTMLDivElement): ScriptData | undefined{
    return scripts.get(dom);
}

export function toggleStatus(dom: HTMLDivElement): void{
    const script=scripts.get(dom);
    if(script!=undefined){
        script.status=!script.status;
        dom.dispatchEvent(new CustomEvent("onStatusToggle"));
    }
}

export function clearScriptsList(): void{
    for(let scriptDom of scripts.keys()){
        scriptDom.remove();
    }
    scripts.clear();
}

export async function getScripts(domConstructor: ()=>HTMLDivElement): Promise<void>{
    try{
        const request=await fetch("http://127.0.0.1:8000/ScriptsManagementRoute/getScriptsDatas");
        const response=await request.json();
        if(request.ok){
            console.log(JSON.parse(response.status));
            for(let scriptFilename of JSON.parse(response.status)){
                let scriptName: string=scriptFilename.name;
                let scriptStatus: boolean=scriptFilename.status;
                addScript({name:scriptName, status: scriptStatus},domConstructor());
            }
        }
    }catch(error){
        throw error;
    }
}