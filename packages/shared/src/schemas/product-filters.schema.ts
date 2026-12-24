import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";
import {
	collections,
	id,
	priceCents,
} from "@talla-clara/shared/schemas/product.schema";
import { queryInteger } from "@talla-clara/shared/schemas/query.schema";
import { isUndefined } from "es-toolkit";
import { z } from "zod";

const filterIds = z
	.array(id)
	.transform((values) => (values.length ? values : undefined))
	.optional();
const apiFilters = z.strictObject({
	search: z.string().trim().optional(),
	collection: z.enum(collections).optional(),
	categories: filterIds,
	colors: filterIds,
	sizes: filterIds,
	minPriceCents: priceCents.optional(),
	maxPriceCents: priceCents.optional(),
});

function validPriceRange({
	minPriceCents: min,
	maxPriceCents: max,
}: z.output<typeof apiFilters>) {
	return isUndefined(min) || isUndefined(max) || min <= max;
}
const priceRangeError = {
	path: ["maxPriceCents"],
	message: "El precio máximo debe ser igual o mayor al mínimo",
};

export const productFiltersSchema = apiFilters.refine(
	validPriceRange,
	priceRangeError,
);
export type ProductFilters = z.output<typeof productFiltersSchema>;

export const productsSearchSchema = apiFilters
	.extend({
		search: z.string().optional(),
		page: queryInteger.pipe(z.number().positive()).optional(),
	})
	.strip()
	.refine(validPriceRange, priceRangeError);
export type ProductsSearch = z.infer<typeof productsSearchSchema>;

const queryList = z
	.union([z.string().transform((value) => [value]), z.array(z.string())])
	.optional();
export const queryIds = queryList.pipe(filterIds);
const queryPrice = queryInteger.optional();

export const productListQuerySchema = apiFilters
	.extend({
		...paginationSchema.shape,
		categories: queryIds,
		colors: queryIds,
		sizes: queryIds,
		minPriceCents: queryPrice,
		maxPriceCents: queryPrice,
	})
	.refine(validPriceRange, priceRangeError);
