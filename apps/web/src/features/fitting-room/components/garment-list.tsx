import { Button } from "@talla-clara/ui/components/button";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { RetryAlert } from "@/components/retry-alert";
import { GarmentCard } from "@/features/fitting-room/components/garment-card";
import { type FittingItem, toItem } from "@/features/fitting-room/outfit";
import type { useProductsQuery } from "@/features/products/api/use-products-query";
import { LoadMoreProducts } from "@/features/products/components/load-more-products";
import { ProductCard } from "@/features/products/components/product-card";

interface Props {
	results: ReturnType<typeof useProductsQuery>;
	items: FittingItem[];
	onToggle: (item: FittingItem) => void;
	onReset: () => void;
}

export function GarmentList({ results, items, onToggle, onReset }: Props) {
	const {
		data,
		error,
		isPending,
		isFetching,
		canLoadMore,
		fetchNextPage,
		isFetchingNextPage,
		isFetchNextPageError,
		refetch,
	} = results;
	return (
		<div aria-busy={isFetching}>
			<div className="grid grid-cols-2 gap-x-4 gap-y-7 lg:gap-x-5">
				{isPending &&
					[1, 2, 3, 4].map((key) => <ProductCard.Skeleton key={key} />)}
				{data?.map((product) => {
					const selected = items.find((item) => item.id === product.id);
					const item = selected ?? toItem(product);
					return (
						<GarmentCard
							key={product.id}
							product={product}
							item={item}
							active={!!selected}
							onToggle={() => onToggle(item)}
						/>
					);
				})}
			</div>
			{data?.length === 0 && !error && (
				<div className="grid justify-items-center gap-4 py-12">
					<p role="status">No hay productos para esta selección</p>
					<Button variant="outline" onClick={onReset}>
						Limpiar filtros
					</Button>
				</div>
			)}
			{canLoadMore && <LoadMoreProducts onLoad={fetchNextPage} />}
			{isFetchingNextPage && (
				<Spinner aria-label="Cargando más productos" className="mx-auto my-5" />
			)}
			{error && (
				<RetryAlert
					message="No se pudieron cargar los productos."
					onRetry={isFetchNextPageError ? fetchNextPage : refetch}
				/>
			)}
		</div>
	);
}
