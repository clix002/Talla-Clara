import { randomUUID } from "node:crypto";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client, escapeIdentifier } from "pg";
import { databaseConfig } from "../src/db/config.js";

// Drizzle qualifies enums and foreign keys with "public". Isolate the entire database.
const database = `e2e_${randomUUID().replaceAll("-", "")}`;
const identifier = escapeIdentifier(database);
const admin = new Client(databaseConfig());
await admin.connect();
try {
	await admin.query(`CREATE DATABASE ${identifier} TEMPLATE template0`);
	try {
		process.env.POSTGRES_DB = database;
		const { db } = await import("../src/db/index.js");
		try {
			const result = await db.$client.query(
				"SELECT current_database() AS name",
			);
			if (result.rows[0]?.name !== database)
				throw new Error("No se pudo aislar la base de pruebas");
			await migrate(db, { migrationsFolder: "./drizzle" });
			const { app } = await import("../src/app.js");
			app.use("/*", serveStatic({ root: "../web/dist" }));
			const server = serve({
				fetch: app.fetch,
				hostname: "127.0.0.1",
				port: 4179,
			});
			await new Promise<void>((resolve, reject) => {
				const stop = () => server.close(() => resolve());
				server.once("error", reject);
				process.once("SIGTERM", stop);
				process.once("SIGINT", stop);
			});
		} finally {
			await db.$client.end();
		}
	} finally {
		await admin.query(`DROP DATABASE ${identifier}`);
	}
} finally {
	await admin.end();
}
