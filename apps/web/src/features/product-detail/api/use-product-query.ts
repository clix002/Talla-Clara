import { useQuery } from "@tanstack/react-query";
import { productKeys } from "@/lib/query-keys";
import { getProduct } from "./get-product";

export function useProductQuery(productId: string) {
	return useQuery({
		queryKey: productKeys.detail(productId),
		queryFn: ({ signal }) => getProduct(productId, signal),
	});
}
