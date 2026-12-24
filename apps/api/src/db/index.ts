import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { databaseConfig } from "@/db/config";
import { relations } from "@/db/relations";
export const db = drizzle({ client: new Pool(databaseConfig()), relations });
