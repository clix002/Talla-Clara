import { Spinner } from "@talla-clara/ui/components/spinner";
import { SiteHeader } from "@/components/layout/site-header";
import { RetryAlert } from "@/components/retry-alert";
import { FiltersLayout, useProductFilters } from "@/features/filters";
import { useProductsQuery } from "./api/use-products-query";
import { LoadMoreProducts } from "./components/load-more-products";
import { ProductGrid } from "./components/product-grid";

function resultsMessage(loading: boolean, count: number) {
	if (loading) return "Actualizando productos…";
	if (count === 0) return "";
	return `Resultados actualizados. Productos visibles: ${count}.`;
}

export function ProductsPage() {
	const { filters, updateFilters, resetFilters } = useProductFilters();
	const {
		data: products,
		error,
		isPending,
		isFetching,
		canLoadMore,
		isFetchingNextPage,
		isFetchNextPageError,
		fetchNextPage,
		refetch,
	} = useProductsQuery(filters);

	return (
		<>
			<SiteHeader />
			<main className="page-width pb-14">
				<FiltersLayout filters={filters} onChange={updateFilters}>
					<p role="status" className="sr-only">
						{isPending && "Cargando productos…"}
						{!error &&
							!isPending &&
							!isFetchingNextPage &&
							resultsMessage(isFetching, products?.length ?? 0)}
					</p>
					<div aria-busy={isFetching}>
						{(isPending || products) && (
							<ProductGrid products={products} onReset={resetFilters} />
						)}
						{canLoadMore && <LoadMoreProducts onLoad={fetchNextPage} />}
						{isFetchingNextPage && (
							<div role="status" className="flex justify-center py-6">
								<Spinner
									aria-hidden="true"
									className="size-6 motion-reduce:animate-none"
								/>
								<span className="sr-only">Cargando más productos…</span>
							</div>
						)}
						{error && !isFetching && (
							<RetryAlert
								message={
									isFetchNextPageError
										? "No se pudieron cargar más productos."
										: "No se pudieron cargar los productos."
								}
								onRetry={isFetchNextPageError ? fetchNextPage : refetch}
							/>
						)}
					</div>
				</FiltersLayout>
			</main>
		</>
	);
}
