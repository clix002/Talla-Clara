import { z } from "zod";

const port = z
	.string()
	.regex(/^\d+$/)
	.transform(Number)
	.pipe(z.int().min(1).max(65535));
const required = z.string().regex(/\S/, "No puede estar vacío");

export const apiEnv = z.object({
	API_PORT: port,
});

export const authEnv = z.object({
	BETTER_AUTH_URL: z
		.url({ protocol: /^https?$/ })
		.refine(
			(url) =>
				process.env.NODE_ENV !== "production" || url.startsWith("https://"),
			"Usa HTTPS en producción",
		),
	BETTER_AUTH_SECRET: required.min(32),
});

export const databaseEnv = z.object({
	POSTGRES_HOST: required,
	POSTGRES_PORT: port,
	POSTGRES_USER: required,
	POSTGRES_PASSWORD: required,
	POSTGRES_DB: required,
	POSTGRES_SSL: z
		.enum(["true", "false"])
		.transform((value) => value === "true"),
});
