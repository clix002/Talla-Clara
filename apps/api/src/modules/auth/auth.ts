import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins";
import { authEnv } from "@/config/env";
import { db } from "@/db";
import * as schema from "@/db/schemas/auth";
import { validateCredentials } from "@/modules/auth/validate-credentials";

const { BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: baseURL } = authEnv.parse(
	process.env,
);

export const auth = betterAuth({
	appName: "Talla Clara",
	baseURL,
	secret,
	database: drizzleAdapter(db, { provider: "pg", schema, transaction: true }),
	emailAndPassword: { enabled: true },
	plugins: [admin()],
	hooks: { before: validateCredentials },
});
