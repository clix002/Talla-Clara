import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";
import {
	collections,
	id,
	priceCents,
} from "@talla-clara/shared/schemas/product.schema";
import { queryInteger } from "@talla-clara/shared/schemas/query.schema";
import { isUndefined } from "es-toolkit";
import { z } from "zod";

const ids = z
	.array(id)
	.transform((values) => (values.length ? values : undefined))
	.optional();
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

export const queryIds = z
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
