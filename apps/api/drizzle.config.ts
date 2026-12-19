import { defineConfig } from "drizzle-kit";
import { databaseConfig } from "./src/db/config.js";

process.loadEnvFile("../../.env");
export default defineConfig({
	dialect: "postgresql",
	schema: "./src/db/schemas/*.ts",
	out: "./drizzle",
	dbCredentials: databaseConfig(),
});
