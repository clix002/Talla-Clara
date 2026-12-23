import {
	collections,
	colorSchema,
	currency,
	id,
	priceCents,
	productSchema,
	sizeSchema,
	variantId,
} from "@talla-clara/shared/schemas/product.schema";
import { productMeasurementsSchema } from "@talla-clara/shared/schemas/product-measurements.schema";
import { z } from "zod";
export const productDetailParamsSchema = z.object({ productId: id });
export const productDetailSchema = productSchema.extend({
	measurements: productMeasurementsSchema,
	model: z.object({
		collection: z.enum(collections),
		glbUrl: z.url(),
		zonesUrl: z.url(),
	}),
	description: z.string(),
	variants: z
		.array(
			z.object({
				id: variantId,
				color: colorSchema,
				size: sizeSchema,
				priceCents,
				currency,
				stock: z.int32().nonnegative(),
			}),
		)
		.min(1),
});
export type ProductDetail = z.infer<typeof productDetailSchema>;
export type ProductVariant = ProductDetail["variants"][number];
