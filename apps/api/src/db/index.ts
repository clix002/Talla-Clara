import { drizzle } from "drizzle-orm/node-postgres";
import { databaseConfig } from "./config.js";
export const db = drizzle({ connection: databaseConfig() });
