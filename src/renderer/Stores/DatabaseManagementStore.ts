export let DatabaseLogs: string[]=[];
export let DatabaseQuery: string="";

export let DatabaseRequestPending: boolean=false;

export function setDatabaseRequestPending(state: boolean): void{
    DatabaseRequestPending=state;
}

export function setDatabaseQuery(text: string): void{
    DatabaseQuery=text;
}

export function addDatabaseLog(log: string): void{
    DatabaseLogs.push(log);
    document.dispatchEvent(
        new CustomEvent("addDatabaseLog",{
            detail:{
                logText:log
            }
        })
    );
    
    if(DatabaseLogs.length>30){
        DatabaseLogs.splice(0,1);
        
        document.dispatchEvent(
            new CustomEvent("onFirstDatabaseLogRemoved",{})
        )
    }
}

export function clearDatabaseLogs(): void{
    DatabaseLogs=[];
    document.dispatchEvent(
        new CustomEvent("onDatabaseLogsClear")
    );
}