import { db } from "@/db";
import { seedProducts } from "@/db/seeds/products";

try {
	const count = await seedProducts(db);
	console.info(`Seed completado para ${count} productos.`);
} finally {
	await db.$client.end();
}
