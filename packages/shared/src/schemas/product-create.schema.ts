import {
	currency,
	id,
	priceCents,
	productSlots,
} from "@talla-clara/shared/schemas/product.schema";
import { z } from "zod";
export const createProductSchema = z.strictObject({
	id,
	name: z.string().trim().min(1),
	description: z.string(),
	categoryId: id,
	modelId: id,
	slot: z.enum(productSlots),
	imageKey: z.string().optional().nullable(),
	variants: z
		.array(
			z.strictObject({
				colorId: id,
				sizeId: id,
				priceCents,
				currency,
				stock: z.int32().nonnegative(),
			}),
		)
		.min(1, "Agrega al menos una variante"),
});
