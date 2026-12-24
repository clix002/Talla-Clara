import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client, escapeIdentifier } from "pg";
import { databaseConfig } from "@/db/config";
import { seedProducts } from "@/db/seeds/products";

// Drizzle qualifies enums and foreign keys with "public". Isolate the entire database.
const database = `e2e_${randomUUID().replaceAll("-", "")}`;
const identifier = escapeIdentifier(database);
const admin = new Client(databaseConfig());
await admin.connect();
try {
	await admin.query(`CREATE DATABASE ${identifier} TEMPLATE template0`);
	try {
		process.env.POSTGRES_DB = database;
		process.env.BETTER_AUTH_URL = "http://127.0.0.1:4179";
		process.env.BETTER_AUTH_SECRET = randomUUID();
		const { db } = await import("@/db/index");
		try {
			const result = await db.$client.query(
				"SELECT current_database() AS name",
			);
			if (result.rows[0]?.name !== database)
				throw new Error("No se pudo aislar la base de pruebas");
			await migrate(db, { migrationsFolder: "./drizzle" });
			await db.$client.query(
				await readFile(new URL("./products.sql", import.meta.url), "utf8"),
			);
			// A colliding ID must abort the entire seed before attaching inventory.
			await db.$client.query(`
				INSERT INTO products (id, name, description, category_id, model_id, slot)
				VALUES ('05-upper', 'Otro producto', '', 'fixtures', 'a', 'lower')
			`);
			await assert.rejects(seedProducts(db), /05-upper no coincide/);
			const inventory = await db.$client.query(
				"SELECT 1 FROM variants WHERE product_id = '05-upper'",
			);
			assert.equal(inventory.rowCount, 0);
			await db.$client.query("DELETE FROM products WHERE id = '05-upper'");
			process.env.UPLOADTHING_APP_ID = "catalog-test";
			process.env.ADMIN_EMAIL = "admin@example.test";
			process.env.ADMIN_PASSWORD = "Admin-test-458!";
			const { seed } = await import("@/db/seed");
			await seed();
			process.env.ADMIN_PASSWORD = "Changed-test-123!";
			await seed();
			const { app } = await import("@/app");
			app.use("/*", serveStatic({ root: "../web/dist" }));
			for (const path of [
				"/products/:productId",
				"/fitting-room",
				"/favorites",
				"/admin",
			])
				app.get(path, serveStatic({ path: "../web/dist/index.html" }));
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
