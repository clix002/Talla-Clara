import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import { partialMatchKey, useQuery } from "@tanstack/react-query";
import { useAccount } from "@/features/auth/auth-provider";
import { getProducts } from "@/features/products/api/get-products";
import { productKeys } from "@/lib/query-keys";

export function useProductsPageQuery(filters: ProductFilters = {}, page = 1) {
	const { user, loading } = useAccount();
	const userId = user?.id;
	return useQuery({
		enabled: !loading,
		queryKey: productKeys.list({ filters, page, userId }),
		queryFn: ({ signal }) => getProducts({ filters, page, signal }),
		placeholderData: (previous, previousQuery) => {
			if (!previousQuery) return;
			const sameUser = partialMatchKey(
				previousQuery.queryKey,
				productKeys.lists({ userId }),
			);
			if (sameUser) return previous;
		},
	});
}
