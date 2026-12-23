import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/features/product-detail/api/get-product";
import { productKeys } from "@/lib/query-keys";

export function useProductQuery(productId: string) {
	return useQuery({
		queryKey: productKeys.detail(productId),
		queryFn: ({ signal }) => getProduct(productId, signal),
	});
}
