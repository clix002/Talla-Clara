import { z } from "zod";
export const collections = ["men", "women"] as const;
export const productSlots = ["upper", "lower", "footwear"] as const;
export const id = z.string().trim().min(1);
export const priceCents = z.int32().nonnegative();
export const currency = z.string().length(3);
export const namedItem = z.object({ id: z.string(), name: z.string() });
export const variantId = z.int().positive();
export const colorSchema = namedItem.extend({ hex: z.string() });
export const sizeSchema = z.object({
	id,
	system: z.string(),
	label: z.string(),
});
export type ProductSize = z.infer<typeof sizeSchema>;

export const productSchema = namedItem.extend({
	isFavorite: z.boolean(),
	imageUrl: z.url().nullable(),
	images: z.record(id, z.url().nullable()).default({}),
	category: namedItem,
	modelId: id,
	slot: z.enum(productSlots),
});

export const productVariantSchema = z.object({
	id: variantId,
	color: colorSchema,
	size: sizeSchema,
	priceCents,
	currency,
	stock: z.int32().nonnegative(),
});
