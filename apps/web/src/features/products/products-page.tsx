import { Button } from "@talla-clara/ui/components/button";
import { LoaderCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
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
			<main className="page-width pt-6 pb-14 md:pt-10">
				<FiltersLayout filters={filters} onChange={updateFilters}>
					<p role="status" className="sr-only">
						{!error &&
							!isPending &&
							!isFetchingNextPage &&
							resultsMessage(isFetching, products?.length ?? 0)}
					</p>
					<div aria-busy={isFetching}>
						{isPending && <p role="status">Cargando productos…</p>}
						{products && (
							<ProductGrid products={products} onReset={resetFilters} />
						)}
						{canLoadMore && <LoadMoreProducts onLoad={fetchNextPage} />}
						{isFetchingNextPage && (
							<div role="status" className="flex justify-center py-6">
								<LoaderCircle
									aria-hidden="true"
									className="size-6 motion-safe:animate-spin"
								/>
								<span className="sr-only">Cargando más productos…</span>
							</div>
						)}
						{error && (
							<div
								role="alert"
								className="grid justify-items-center gap-4 py-16"
							>
								<p>{error.message}</p>
								<Button
									onClick={() =>
										isFetchNextPageError ? fetchNextPage() : refetch()
									}
								>
									Reintentar
								</Button>
							</div>
						)}
					</div>
				</FiltersLayout>
			</main>
		</>
	);
}
