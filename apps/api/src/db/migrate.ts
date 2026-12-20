import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "@/db/index";

try {
	await migrate(db, { migrationsFolder: "./drizzle" });
} finally {
	await db.$client.end();
}
