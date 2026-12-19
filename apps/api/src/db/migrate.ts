import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "./index.js";

try {
	await migrate(db, { migrationsFolder: "./drizzle" });
} finally {
	await db.$client.end();
}
