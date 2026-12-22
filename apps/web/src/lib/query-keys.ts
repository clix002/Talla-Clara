import type { ProductFilters } from "@talla-clara/shared/schemas/products";

const PRODUCTS = "products";

export const productKeys = {
	detail: (id: string) => [PRODUCTS, "detail", id] as const,
	list: (filters: ProductFilters) => [PRODUCTS, filters] as const,
	options: [PRODUCTS, "options"] as const,
};
