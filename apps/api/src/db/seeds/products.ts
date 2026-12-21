import { readFile } from "node:fs/promises";
import {
	collections,
	createProductSchema,
	productSlots,
} from "@talla-clara/shared/schemas/products";
import { uniqBy } from "es-toolkit";
import { z } from "zod";
import type { db } from "@/db";
import { categories } from "@/db/schemas/categories";
import { colors } from "@/db/schemas/colors";
import { models } from "@/db/schemas/models";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";
import {
	categoryNames,
	clothing,
	footwear,
	inventory,
	palette,
} from "./inventory";

const manifest = z
	.array(
		z.object({
			id: z.string(),
			name: z.string().min(1),
			model: z.string().min(1),
			collection: z.enum(collections),
			slot: z.enum(productSlots),
			imageKey: z.string().min(1),
		}),
	)
	.min(1);

export async function seedProducts(database: typeof db) {
	const file = new URL(
		"../../../../../packages/assets/catalogo/catalogo.json",
		import.meta.url,
	);
	const entries = manifest.parse(JSON.parse(await readFile(file, "utf8")));
	const rows = entries.map(({ id, name, slot, model, imageKey }) => {
		const item = inventory[id];
		if (!item) throw new Error(`Faltan variantes para ${id}`);
		const [categoryId, colorId, price, labels] = item;
		return createProductSchema.parse({
			id,
			name,
			categoryId,
			description: name,
			modelId: model,
			slot,
			imageKey,
			variants: labels.map((label) => ({
				sizeId: label.toLowerCase(),
				colorId,
				priceCents: price * 100,
				currency: "PEN",
				stock: 10,
			})),
		});
	});
	await database.transaction(async (tx) => {
		await tx
			.insert(categories)
			.values(Object.entries(categoryNames).map(([id, name]) => ({ id, name })))
			.onConflictDoNothing({ target: categories.id });
		await tx
			.insert(colors)
			.values(
				Object.entries(palette).map(([id, [name, hex]]) => ({ id, name, hex })),
			)
			.onConflictDoNothing({ target: colors.id });
		await tx
			.insert(sizes)
			.values(
				[...clothing, ...footwear].map((label) => ({
					id: label.toLowerCase(),
					label,
					system: footwear.includes(label) ? "EU" : "alpha",
				})),
			)
			.onConflictDoNothing({ target: sizes.id });
		await tx
			.insert(models)
			.values(
				uniqBy(entries, (e) => e.model).map(({ model: id, collection }) => ({
					id,
					collection,
					glbKey: `vestidos/${id}.glb`,
					zonesKey: `zonas/${id}.bin`,
				})),
			)
			.onConflictDoNothing({ target: models.id });
		await tx
			.insert(products)
			.values(rows.map(({ variants: _, ...product }) => product))
			.onConflictDoNothing({ target: products.id });
		await tx
			.insert(variants)
			.values(
				rows.flatMap(({ id, variants }) =>
					variants.map((v) => ({ ...v, productId: id })),
				),
			)
			.onConflictDoNothing({
				target: [variants.productId, variants.colorId, variants.sizeId],
			});
	});
	return rows.length;
}
