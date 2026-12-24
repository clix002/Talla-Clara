import { pageInfoSchema } from "@talla-clara/shared/schemas/pagination.schema";
import {
	colorSchema,
	productSchema,
	productVariantSchema,
	sizeSchema,
} from "@talla-clara/shared/schemas/product.schema";
import { z } from "zod";
export const productListSchema = z.object({
	docs: z.array(
		productSchema.extend({
			defaultVariant: productVariantSchema,
			colors: z.array(colorSchema),
			sizes: z.array(sizeSchema),
		}),
	),
	info: pageInfoSchema,
});
export type ProductList = z.infer<typeof productListSchema>;
