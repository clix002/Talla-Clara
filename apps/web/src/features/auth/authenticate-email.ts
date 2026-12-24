import {
	type SignInInput,
	type SignUpInput,
	signInSchema,
	signUpSchema,
} from "@talla-clara/shared/schemas/auth.schema";
import { authClient } from "@/features/auth/client";

function authError(status: number, register: boolean) {
	if (status === 429) return "Demasiados intentos. Espera un momento.";
	return register
		? "No se pudo crear la cuenta. Si ya tienes una, inicia sesión."
		: "Correo o contraseña incorrectos.";
}

export async function authenticateEmail(
	value: SignInInput | SignUpInput,
	register: boolean,
) {
	const credentials = register
		? { register: true as const, data: signUpSchema.parse(value) }
		: { register: false as const, data: signInSchema.parse(value) };
	try {
		const result = credentials.register
			? await authClient.signUp.email(credentials.data)
			: await authClient.signIn.email(credentials.data);
		if (result.error) return authError(result.error.status, register);
	} catch {
		return "No pudimos conectarnos. Inténtalo de nuevo.";
	}
}
