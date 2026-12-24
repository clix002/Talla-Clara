import { useInfiniteQuery } from "@tanstack/react-query";
import type { User } from "@/features/auth/client";
import { getFavoriteProducts } from "@/features/favorites/api/get-favorite-products";
import { infinitePageOptions, selectPageDocs } from "@/lib/infinite-pages";
import { favoriteKeys } from "@/lib/query-keys";

export function useFavoriteProductsQuery(userId?: User["id"]) {
	return useInfiniteQuery({
		queryKey: favoriteKeys.products({ userId }),
		enabled: !!userId,
		...infinitePageOptions,
		queryFn: ({ pageParam, signal }) =>
			getFavoriteProducts({ page: pageParam, signal }),
		select: selectPageDocs,
	});
}
