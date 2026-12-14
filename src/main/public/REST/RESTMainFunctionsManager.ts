import { type LimitedRESTMainFunction, type RESTMainFunctions, type RootRESTMainFunction, type ScriptData } from "../../types.js";
import { pathToFileURL } from "url";

export async function getRESTMainFunctions(scriptsData: ScriptData[]): Promise<RESTMainFunctions>{
    try{
        let mainFunctions: RESTMainFunctions={
            root:[],
            limited:[]
        }

        for(let scriptData of scriptsData){
            const fileExports=await import(pathToFileURL(scriptData.name).href);
            if(fileExports.REST_main==undefined){
                throw new Error(`REST_main is undefined in ${scriptData.name}`);
            }
            if(scriptData.name.endsWith(".fedagora.js")){
                let mainFunction: LimitedRESTMainFunction=fileExports.REST_main;
                mainFunctions.limited.push(mainFunction);
            }else if(scriptData.name.endsWith(".fedagora.root.js")){
                let mainFunction: RootRESTMainFunction=fileExports.REST_main;
                mainFunctions.root.push(mainFunction);
            }
        }
        return mainFunctions;
    }catch(error){
        throw error;
    }
}

export function executeRESTMainFunctions(restMainFunctions: RESTMainFunctions){
    try{
        for(let limitedRestMainFunction of restMainFunctions.limited){
            limitedRestMainFunction();
        }
        for(let rootRestMainFunction of restMainFunctions.root){
            rootRestMainFunction();
        }
    }catch(error){
        throw error;
    }
}