import { useQuery } from "@tanstack/react-query";
import { useAccount } from "@/features/auth/auth-provider";
import { getProduct } from "@/features/product-detail/api/get-product";
import { productKeys } from "@/lib/query-keys";

export function useProductQuery(productId: string) {
	const { user, loading } = useAccount();
	return useQuery({
		enabled: !loading,
		queryKey: productKeys.detail({ productId, userId: user?.id }),
		queryFn: ({ signal }) => getProduct(productId, signal),
	});
}
