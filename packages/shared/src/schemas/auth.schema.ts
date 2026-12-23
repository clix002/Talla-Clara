import { z } from "zod";
export const roles = { admin: "admin", customer: "user" } as const;
export const signInSchema = z.object({
	email: z.string().trim().pipe(z.email("Ingresa un correo válido.")),
	password: z
		.string()
		.min(8, "Usa al menos 8 caracteres.")
		.max(128, "Usa hasta 128 caracteres."),
});
export const signUpSchema = signInSchema.extend({
	name: z
		.string()
		.trim()
		.min(1, "Ingresa tu nombre.")
		.max(100, "Usa hasta 100 caracteres."),
});

export type SignInInput = z.input<typeof signInSchema>;
export type SignUpInput = z.input<typeof signUpSchema>;
