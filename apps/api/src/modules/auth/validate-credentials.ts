import {
	signInSchema,
	signUpSchema,
} from "@talla-clara/shared/schemas/auth.schema";
import { APIError, createAuthMiddleware } from "better-auth/api";
import type { ZodObject } from "zod";

const schemas = new Map<string, ZodObject>([
	["/sign-in/email", signInSchema],
	["/sign-up/email", signUpSchema],
]);

export const validateCredentials = createAuthMiddleware(
	async ({ path, body }) => {
		const schema = schemas.get(path);
		if (!schema) return;

		const result = schema.safeParse(body);
		if (!result.success) {
			throw new APIError("BAD_REQUEST", {
				message: result.error.issues[0].message,
			});
		}

		return { context: { body: { ...body, ...result.data } } };
	},
);
