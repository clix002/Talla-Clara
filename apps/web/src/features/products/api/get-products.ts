import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import { productListSchema } from "@talla-clara/shared/schemas/product-list.schema";
import { client, withSignal } from "@/lib/api";

interface ProductsRequest {
	filters: ProductFilters;
	page: number;
	signal: AbortSignal;
}

export async function getProducts({ filters, page, signal }: ProductsRequest) {
	const query = { ...filters, page };
	const response = await client.api.products.$get(
		{ query },
		withSignal(signal),
	);
	if (!response.ok) throw new Error("No se pudieron cargar los productos.");
	return productListSchema.parse(await response.json());
}
