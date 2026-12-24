import { Button } from "@talla-clara/ui/components/button";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { createRoute, Link } from "@tanstack/react-router";
import { isEmpty } from "es-toolkit/compat";
import { LoadMore } from "@/components/load-more";
import { RetryAlert } from "@/components/retry-alert";
import { useAccount } from "@/features/auth/auth-provider";
import { ProtectedPage } from "@/features/auth/protected-page";
import { useFavoriteProducts } from "@/features/favorites/api";
import { ProductGrid } from "@/features/products/components/product-grid";
import { rootRoute } from "@/routes/root";

function Favorites() {
	const { user } = useAccount();
	const {
		data,
		error,
		refetch,
		hasNextPage,
		isFetching,
		isFetchNextPageError,
		fetchNextPage,
	} = useFavoriteProducts(user?.id);
	if (error)
		return (
			<RetryAlert
				message={error.message}
				onRetry={() => (isFetchNextPageError ? fetchNextPage() : refetch())}
			/>
		);
	if (!data) return <Spinner />;
	if (!isEmpty(data))
		return (
			<>
				<ProductGrid products={data} onReset={refetch} />
				{hasNextPage && !isFetching && <LoadMore onLoad={fetchNextPage} />}
			</>
		);
	return (
		<div className="grid justify-items-center gap-4 py-16">
			<p>Aún no tienes favoritos.</p>
			<Button asChild>
				<Link to="/">Ver productos</Link>
			</Button>
		</div>
	);
}
export const favoritesRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/favorites",
	component: () => (
		<ProtectedPage>
			<h1 className="mb-6 text-3xl font-bold">Favoritos</h1>
			<Favorites />
		</ProtectedPage>
	),
});
