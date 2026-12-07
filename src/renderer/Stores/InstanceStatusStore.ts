export let APIsStatus: Record<string,any>={
    "togglePublicRestApiStatus":false,
    "togglePublicWsApiStatus":false,
}

export let logs: string[]=[]

export function addLog(log: string){
    logs.push(log);
    document.dispatchEvent(
        new CustomEvent("addLog",{
            detail:{
                logText:log
            }
        })
    );

    if(logs.length>30){
        logs.splice(0,1);
        
        document.dispatchEvent(
            new CustomEvent("onFirstLogRemoved",{})
        )
    }
}