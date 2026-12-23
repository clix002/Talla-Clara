import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import { partialMatchKey, useInfiniteQuery } from "@tanstack/react-query";
import { useAccount } from "@/features/auth/auth-provider";
import { getProducts } from "@/features/products/api/get-products";
import { infinitePageOptions, selectPageDocs } from "@/lib/infinite-pages";
import { productKeys } from "@/lib/query-keys";

export function useProductsQuery(filters: ProductFilters = {}) {
	const { user, loading } = useAccount();
	const userId = user?.id;
	const query = useInfiniteQuery({
		enabled: !loading,
		queryKey: productKeys.list({ filters, userId }),
		...infinitePageOptions,
		queryFn: ({ signal, pageParam }) =>
			getProducts({ filters, page: pageParam, signal }),
		placeholderData: (previous, previousQuery) => {
			if (!previousQuery) return;
			const sameUser = partialMatchKey(
				previousQuery.queryKey,
				productKeys.lists({ userId }),
			);
			if (sameUser) return previous;
		},
		select: selectPageDocs,
	});

	const canLoadMore =
		query.hasNextPage &&
		!query.isFetching &&
		!query.isPlaceholderData &&
		!query.isError;

	return {
		canLoadMore,
		data: query.data,
		error: query.error,
		isPending: query.isPending,
		isFetching: query.isFetching,
		isFetchingNextPage: query.isFetchingNextPage,
		isFetchNextPageError: query.isFetchNextPageError,
		fetchNextPage: query.fetchNextPage,
		refetch: query.refetch,
	};
}
