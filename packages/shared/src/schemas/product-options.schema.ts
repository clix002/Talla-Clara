import {
	colorSchema,
	namedItem,
	priceCents,
	sizeSchema,
} from "@talla-clara/shared/schemas/product.schema";
import { queryIds } from "@talla-clara/shared/schemas/product-filters.schema";
import { z } from "zod";
export const productOptionsQuerySchema = z.strictObject({
	categories: queryIds,
	sizes: queryIds,
});
export type ProductOptionsQuery = z.output<typeof productOptionsQuerySchema>;

export const productOptionsSchema = z.object({
	categories: z.array(namedItem.extend({ count: z.int().nonnegative() })),
	colors: z.array(colorSchema),
	sizeGroups: z.array(
		z.object({
			system: z.string(),
			title: z.string().nullable(),
			sizes: z.array(sizeSchema),
		}),
	),
	maxPriceCents: priceCents,
});
export type ProductOptions = z.infer<typeof productOptionsSchema>;
