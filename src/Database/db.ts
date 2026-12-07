import { PGlite } from "@electric-sql/pglite"
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";
import { rm } from "node:fs/promises"

export let pg: PGlite | null= null; 

export async function startDatabase(): Promise<void>{
    try{
        const database=new PGlite(join(dirname(fileURLToPath(import.meta.url)),"./data"));
        await database.waitReady;
        pg=database;
        console.log("PGlite has been started successfully !")
    }catch(error){
        pg=null;
        const message=error instanceof Error ? error.message : String(error);
        console.log(message);
    }
}

export async function clearDatabase(): Promise<string>{
    try{
        await rm(join(dirname(fileURLToPath(import.meta.url)),"./data"),{recursive:true, force:true});
        await startDatabase();
        console.log("database has been cleared successfully !");
        return "database has been cleared successfully !";
    }catch(error){
        const message=error instanceof Error ? error.message : String(error);
        console.log(`database failed to be cleared : ${message}`);
        throw new Error(`database failed to be cleared : ${message}`);
    }
}