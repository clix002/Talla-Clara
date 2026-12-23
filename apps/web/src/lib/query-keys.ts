import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import type { ProductOptionsQuery } from "@talla-clara/shared/schemas/product-options.schema";

const PRODUCTS = "products";

export const productKeys = {
	detail: (id: string) => [PRODUCTS, "detail", id] as const,
	list: (filters: ProductFilters) => [PRODUCTS, filters] as const,
	options: (query: ProductOptionsQuery) =>
		[PRODUCTS, "options", query] as const,
};
