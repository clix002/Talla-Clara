import { SiteHeader } from "@/components/layout/site-header";
import { PaginationControls } from "@/components/pagination-controls";
import { RetryAlert } from "@/components/retry-alert";
import { FiltersLayout, useFilters } from "@/features/filters";
import { useProductsPageQuery } from "@/features/products/api/use-products-page-query";
import { ProductGrid } from "@/features/products/components/product-grid";

function resultsMessage(loading: boolean, count: number) {
	if (loading) return "Actualizando productos…";
	if (count === 0) return "";
	return `Resultados actualizados. Productos visibles: ${count}.`;
}

export function ProductsPage() {
	const { filters, page, setPage, resetFilters } = useFilters();
	const { data, error, isPending, isFetching, isPlaceholderData, refetch } =
		useProductsPageQuery(filters, page);
	const products = data?.docs;

	return (
		<>
			<SiteHeader />
			<main className="page-width pb-14">
				<FiltersLayout>
					<p role="status" className="sr-only">
						{isPending && "Cargando productos…"}
						{!error &&
							!isPending &&
							resultsMessage(isFetching, products?.length ?? 0)}
					</p>
					<div aria-busy={isFetching}>
						{(isPending || products) && (
							<ProductGrid products={products} onReset={resetFilters} />
						)}
						{data && !error && (
							<PaginationControls
								info={data.info}
								onPageChange={setPage}
								disabled={isFetching || isPlaceholderData}
							/>
						)}
						{error && !isFetching && (
							<RetryAlert
								message="No se pudieron cargar los productos."
								onRetry={refetch}
							/>
						)}
					</div>
				</FiltersLayout>
			</main>
		</>
	);
}
