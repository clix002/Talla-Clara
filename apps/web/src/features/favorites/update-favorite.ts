import type { ProductDetail } from "@talla-clara/shared/schemas/product-detail.schema";
import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";
import type { InfiniteData, QueryClient } from "@tanstack/react-query";
import type { ChangeFavorite } from "@/features/favorites/types";
import { productKeys } from "@/lib/query-keys";

export async function updateFavorite(
	cache: QueryClient,
	{ userId, productId, save: isFavorite }: ChangeFavorite,
) {
	const lists = { queryKey: productKeys.lists({ userId }) };
	const detail = { queryKey: productKeys.detail({ productId, userId }) };
	// After sign-in, product requests can start before the pending favorite is saved.
	const queries = cache.getQueryCache();
	const pending = [
		...queries.findAll(lists),
		...queries.findAll(detail),
	].filter((query) => query.state.fetchStatus === "fetching");
	await Promise.allSettled(pending.map((query) => query.promise));

	cache.setQueriesData<ProductDetail | null>(
		detail,
		(product) => product && { ...product, isFavorite },
	);
	cache.setQueriesData<InfiniteData<ProductList>>(
		lists,
		(data) =>
			data && {
				...data,
				pages: data.pages.map((page) => ({
					...page,
					docs: page.docs.map((product) =>
						product.id === productId ? { ...product, isFavorite } : product,
					),
				})),
			},
	);
}
