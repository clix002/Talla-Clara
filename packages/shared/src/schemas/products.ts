import {
	pageInfoSchema,
	paginationSchema,
} from "@talla-clara/shared/schemas/pagination";
import { queryInteger } from "@talla-clara/shared/schemas/query";
import { isUndefined } from "es-toolkit";
import { z } from "zod";

export const collections = ["men", "women"] as const;
export const productSlots = ["upper", "lower", "footwear"] as const;
const id = z.string().trim().min(1);

const ids = z
	.array(id)
	.transform((values) => (values.length ? values : undefined))
	.optional();
const priceCents = z.int32().nonnegative();
const currency = z.string().length(3);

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

const filters = z.strictObject({
	search: z.string().optional(),
	collection: z.enum(collections).optional(),
	categories: ids,
	colors: ids,
	sizes: ids,
	minPriceCents: priceCents.optional(),
	maxPriceCents: priceCents.optional(),
});

function validPriceRange({
	minPriceCents: min,
	maxPriceCents: max,
}: z.output<typeof filters>) {
	return isUndefined(min) || isUndefined(max) || min <= max;
}
const priceRangeError = {
	path: ["maxPriceCents"],
	message: "El precio máximo debe ser igual o mayor al mínimo",
};
export const productFiltersSchema = filters.refine(
	validPriceRange,
	priceRangeError,
);

export type ProductFilters = z.input<typeof productFiltersSchema>;

export const productsSearchSchema = productFiltersSchema.strip().catch({});
export type ProductsSearch = z.infer<typeof productsSearchSchema>;

export const productApiFiltersSchema = productFiltersSchema.safeExtend({
	ids,
	search: z.string().trim().optional(),
});

const queryIds = z
	.union([z.string().transform((value) => [value]), z.array(z.string())])
	.optional()
	.pipe(ids);
const queryPrice = queryInteger.optional();

export const productListQuerySchema = filters
	.extend({
		...paginationSchema.shape,
		search: productApiFiltersSchema.shape.search,
		ids: queryIds,
		categories: queryIds,
		colors: queryIds,
		sizes: queryIds,
		minPriceCents: queryPrice,
		maxPriceCents: queryPrice,
	})
	.refine(validPriceRange, priceRangeError);

const productImagesSchema = z.record(id, z.url().nullable()).default({});
const namedItem = z.object({ id: z.string(), name: z.string() });
const variantId = z.int().positive();
const colorSchema = namedItem.extend({ hex: z.string() });
const sizeSchema = z.object({ id, system: z.string(), label: z.string() });

export const productDetailParamsSchema = z.object({ productId: id });
export const productDetailSchema = namedItem.extend({
	model: z.object({
		collection: z.enum(collections),
		glbUrl: z.url(),
		zonesUrl: z.url(),
	}),
	description: z.string(),
	imageUrl: z.url().nullable(),
	images: productImagesSchema,
	category: namedItem,
	modelId: id,
	slot: z.enum(productSlots),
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

export const productListSchema = z.object({
	docs: z.array(
		namedItem.extend({
			imageUrl: z.url().nullable(),
			images: productImagesSchema,
			category: namedItem,
			modelId: id,
			slot: z.enum(productSlots),
			variantId,
			priceCents,
			currency,
			colors: z.array(colorSchema),
			sizes: z.array(sizeSchema),
		}),
	),
	info: pageInfoSchema,
});
export type ProductList = z.infer<typeof productListSchema>;

export const productOptionsSchema = z.object({
	categories: z.array(
		namedItem.extend({ count: z.int().nonnegative(), footwear: z.boolean() }),
	),
	colors: z.array(colorSchema),
	sizes: z.array(sizeSchema),
	maxPriceCents: priceCents,
});
export type ProductOptions = z.infer<typeof productOptionsSchema>;
