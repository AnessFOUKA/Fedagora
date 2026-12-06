import { PGlite } from "@electric-sql/pglite"
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";
import { rm } from "node:fs/promises"

let pg: PGlite | null= null; 

export async function startDatabase(): Promise<string>{
    try{
        const database=new PGlite(join(dirname(fileURLToPath(import.meta.url)),"./data"));
        await database.waitReady;
        pg=database;
        console.log("PGlite has been started successfully !")
        return "PGlite has been started successfully !";
    }catch(error){
        const message=error instanceof Error ? error.message : String(error);
        console.log(message);
        throw new Error(message);
    }
}

export async function closeDatabase(): Promise<string>{
    try{
        if(pg!=null){
            await pg.close();
            console.log("database has been closed successfully !");
            return "database has been closed successfully !";
        }else{
            console.log("database failed to close : database was not opened !");
            throw new Error("database failed to close : database was not opened !");
        }
    }catch(error){
        throw error;
    }
}

export async function clearDatabase(): Promise<string>{
    try{
        await rm(join(dirname(fileURLToPath(import.meta.url)),"./data"),{recursive:true, force:true});
        console.log("database has been cleared successfully");
        return "database has been cleared successfully";
    }catch(error){
        const message=error instanceof Error ? error.message : String(error);
        console.log(`database failed de be cleared : ${message}`);
        throw new Error(`database failed de be cleared : ${message}`);
    }
}