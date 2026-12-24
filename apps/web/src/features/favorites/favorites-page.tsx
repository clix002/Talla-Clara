import { Button } from "@talla-clara/ui/components/button";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { Link } from "@tanstack/react-router";
import { isEmpty } from "es-toolkit/compat";
import { LoadMore } from "@/components/load-more";
import { RetryAlert } from "@/components/retry-alert";
import { useAccount } from "@/features/auth/auth-provider";
import { useFavoriteProductsQuery } from "@/features/favorites/api/use-favorite-products-query";
import { ProductGrid } from "@/features/products/components/product-grid";

export function FavoritesPage() {
	const { user } = useAccount();
	const {
		data,
		error,
		refetch,
		hasNextPage,
		isFetching,
		isFetchNextPageError,
		fetchNextPage,
	} = useFavoriteProductsQuery(user?.id);

	return (
		<>
			<h1 className="mb-6 text-3xl font-bold">Favoritos</h1>
			{error && !isFetchNextPageError ? (
				<RetryAlert message={error.message} onRetry={refetch} />
			) : !data ? (
				<Spinner />
			) : !isEmpty(data) ? (
				<>
					<ProductGrid products={data} onReset={refetch} />
					{hasNextPage && !isFetching && !error && (
						<LoadMore onLoad={fetchNextPage} />
					)}
					{isFetchNextPageError && (
						<RetryAlert message={error.message} onRetry={fetchNextPage} />
					)}
				</>
			) : (
				<div className="grid justify-items-center gap-4 py-16">
					<p>Aún no tienes favoritos.</p>
					<Button asChild>
						<Link to="/">Ver productos</Link>
					</Button>
				</div>
			)}
		</>
	);
}
