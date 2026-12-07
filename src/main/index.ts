import { startDatabase } from "../Database/db.js";
import startServerAPI from "./server/REST/ServerRESTAPI.js";

await startDatabase();
startServerAPI();