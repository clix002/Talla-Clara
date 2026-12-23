import type { ProductsSearch } from "@talla-clara/shared/schemas/product-filters.schema";
import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";
import {
	type InfiniteData,
	keepPreviousData,
	useInfiniteQuery,
} from "@tanstack/react-query";
import { getProducts } from "@/features/products/api/get-products";
import { productKeys } from "@/lib/query-keys";

function selectProducts({ pages }: InfiniteData<ProductList>) {
	return pages.flatMap(({ docs }) => docs);
}

export function useProductsQuery(filters: ProductsSearch = {}) {
	const query = useInfiniteQuery({
		queryKey: productKeys.list(filters),
		initialPageParam: 1,
		queryFn: ({ signal, pageParam }) =>
			getProducts({ filters, page: pageParam, signal }),
		getNextPageParam: ({ info }) =>
			info.hasNextPage ? info.page + 1 : undefined,
		select: selectProducts,
		placeholderData: keepPreviousData,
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
