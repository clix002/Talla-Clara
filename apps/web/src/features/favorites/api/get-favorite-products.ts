import { productListSchema } from "@talla-clara/shared/schemas/product-list.schema";
import { client, withSignal } from "@/lib/api";

interface FavoriteProductsRequest {
	page: number;
	signal: AbortSignal;
}

export async function getFavoriteProducts({
	page,
	signal,
}: FavoriteProductsRequest) {
	const response = await client.api.favorites.products.$get(
		{ query: { page } },
		withSignal(signal),
	);
	if (!response.ok) throw new Error("No se pudieron cargar tus favoritos.");
	return productListSchema.parse(await response.json());
}
