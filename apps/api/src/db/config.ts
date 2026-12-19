import { databaseEnv } from "../config/env.js";

export function databaseConfig() {
	const env = databaseEnv.parse(process.env);
	return {
		host: env.POSTGRES_HOST,
		port: env.POSTGRES_PORT,
		user: env.POSTGRES_USER,
		password: env.POSTGRES_PASSWORD,
		database: env.POSTGRES_DB,
		ssl: env.POSTGRES_SSL,
	};
}
