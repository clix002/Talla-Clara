import { roles, signUpSchema } from "@talla-clara/shared/schemas/auth.schema";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { user } from "@/db/schemas/auth";
import { seedProducts } from "@/db/seeds/products";
import { auth } from "@/modules/auth/auth";

async function seedAdmin() {
	const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
	if (!ADMIN_EMAIL && !ADMIN_PASSWORD) return;

	const credentials = signUpSchema.parse({
		name: "Administrador",
		email: ADMIN_EMAIL?.trim().toLowerCase(),
		password: ADMIN_PASSWORD,
	});
	const [existing] = await db
		.select({ role: user.role })
		.from(user)
		.where(eq(user.email, credentials.email));
	if (existing) {
		if (existing.role !== roles.admin)
			throw new Error("El correo de administrador ya pertenece a un cliente.");
		return;
	}
	await auth.api.createUser({ body: { ...credentials, role: roles.admin } });
}

export async function seed() {
	const count = await seedProducts(db);
	await seedAdmin();
	return count;
}

if (import.meta.main) {
	try {
		const count = await seed();
		console.info(`Seed completado para ${count} productos.`);
	} finally {
		await db.$client.end();
	}
}
