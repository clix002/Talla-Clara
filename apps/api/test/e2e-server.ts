import { randomUUID } from "node:crypto";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";

// Only test tables are visible to this process, even on new pool connections.
const schema = `e2e_${randomUUID().replaceAll("-", "")}`;
process.env.PGOPTIONS = `-c search_path=${schema}`;
const { db } = await import("../src/db/index.js");
const namespace = sql.identifier(schema);

async function cleanup() {
	try {
		await db.execute(sql`drop schema if exists ${namespace} cascade`);
	} finally {
		await db.$client.end();
	}
}

await db.execute(sql`create schema ${namespace}`);
try {
	const result = await db.execute(sql`select current_schema() as name`);
	if (result.rows[0]?.name !== schema)
		throw new Error("No se pudo aislar el esquema de pruebas");
	await migrate(db, {
		migrationsFolder: "./drizzle",
		migrationsSchema: schema,
	});
	const { app } = await import("../src/app.js");
	app.use("/*", serveStatic({ root: "../web/dist" }));
	const server = serve({ fetch: app.fetch, hostname: "127.0.0.1", port: 4179 });
	const stop = () => server.close(() => void cleanup());
	process.once("SIGTERM", stop);
	process.once("SIGINT", stop);
} catch (error) {
	await cleanup();
	throw error;
}
