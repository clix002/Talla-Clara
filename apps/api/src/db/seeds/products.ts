import { readFile } from "node:fs/promises";
import {
	collections,
	productSlots,
} from "@talla-clara/shared/schemas/product.schema";
import { createProductSchema } from "@talla-clara/shared/schemas/product-create.schema";
import { inArray, sql } from "drizzle-orm";
import { isEqual, keyBy, uniqBy } from "es-toolkit";
import { z } from "zod";
import type { db } from "@/db";
import { categories } from "@/db/schemas/categories";
import { colors } from "@/db/schemas/colors";
import { models } from "@/db/schemas/models";
import { productImages } from "@/db/schemas/product-images";
import { productMeasurements } from "@/db/schemas/product-measurements";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";
import {
	categoryNames,
	clothing,
	footwear,
	inventory,
	palette,
} from "@/db/seeds/inventory";
import { exampleMeasurements } from "@/db/seeds/measurements";

const manifest = z
	.array(
		z.object({
			id: z.string(),
			name: z.string().min(1),
			model: z.string().min(1),
			collection: z.enum(collections),
			slot: z.enum(productSlots),
			imageKeys: z.record(z.string(), z.string().min(1)),
		}),
	)
	.min(1);

export async function seedProducts(database: typeof db) {
	const file = new URL(
		"../../../../../packages/assets/catalogo/catalogo.json",
		import.meta.url,
	);
	const entries = manifest.parse(JSON.parse(await readFile(file, "utf8")));
	const modelFile = new URL("./models.json", file);
	const assets = z
		.record(
			z.string(),
			z.object({ glbKey: z.string().min(1), zonesKey: z.string().min(1) }),
		)
		.parse(JSON.parse(await readFile(modelFile, "utf8")));
	const modelRows = uniqBy(entries, (entry) => entry.model).map(
		({ model: id, collection }) => {
			if (!assets[id]) throw new Error(`Faltan archivos del modelo ${id}`);
			return { id, collection, ...assets[id] };
		},
	);
	const rows = entries.map(({ id, name, slot, model, imageKeys }) => {
		const item = inventory[id];
		if (!item) throw new Error(`Faltan variantes para ${id}`);
		const [categoryId, colorIds, price, labels] = item;
		if (
			colorIds.some((color) => !imageKeys[color]) ||
			Object.keys(imageKeys).length !== colorIds.length
		)
			throw new Error(`Fotos incompletas para ${id}`);
		return createProductSchema.parse({
			id,
			name,
			categoryId,
			description: name,
			modelId: model,
			slot,
			imageKey: imageKeys[colorIds[0]],
			variants: colorIds.flatMap((colorId) =>
				labels.map((label) => ({
					sizeId: label.toLowerCase(),
					colorId,
					priceCents: price * 100,
					currency: "PEN",
					stock: 10,
				})),
			),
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
			.values(modelRows)
			.onConflictDoUpdate({
				target: models.id,
				set: {
					glbKey: sql`excluded.glb_key`,
					zonesKey: sql`excluded.zones_key`,
				},
				setWhere: sql`${models.glbKey} = 'vestidos/' || ${models.id} || '.glb' and ${models.zonesKey} = 'zonas/' || ${models.id} || '.bin'`,
			});
		const expected = rows.map(({ variants: _, ...product }) => product);
		await tx
			.insert(products)
			.values(expected)
			.onConflictDoNothing({ target: products.id });
		const stored = await tx
			.select()
			.from(products)
			.where(
				inArray(
					products.id,
					expected.map(({ id }) => id),
				),
			)
			.for("update");
		const byId = keyBy(stored, (product) => product.id);
		for (const product of expected) {
			if (!isEqual(byId[product.id], product)) {
				throw new Error(
					`El producto ${product.id} no coincide con el catálogo de ejemplo`,
				);
			}
		}
		await tx
			.insert(productImages)
			.values(
				entries.flatMap(({ id, imageKeys }) =>
					Object.entries(imageKeys).map(([colorId, imageKey]) => ({
						productId: id,
						colorId,
						imageKey,
					})),
				),
			)
			.onConflictDoUpdate({
				target: [productImages.productId, productImages.colorId],
				set: { imageKey: sql`excluded.image_key` },
			});
		await tx
			.insert(productMeasurements)
			.values(entries.flatMap(({ id }) => exampleMeasurements(id)))
			.onConflictDoNothing();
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
