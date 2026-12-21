import {
	type ProductsSearch,
	productListSchema,
} from "@talla-clara/shared/schemas/products";
import { client, withSignal } from "@/lib/api";

interface ProductsRequest {
	filters: ProductsSearch;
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
