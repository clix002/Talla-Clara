import { Button } from "@talla-clara/ui/components/button";
import {
	getRouteApi,
	Link,
	useLocation,
	useRouter,
} from "@tanstack/react-router";
import { isUndefined } from "es-toolkit";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { RetryAlert } from "@/components/retry-alert";
import { useProductQuery } from "@/features/product-detail/api/use-product-query";
import { ProductInfo } from "@/features/product-detail/components/product-info";

const route = getRouteApi("/products/$productId");

export function ProductDetailPage({ productId }: { productId: string }) {
	const { history } = useRouter();
	const { variantId } = route.useSearch();
	const navigate = route.useNavigate();
	function selectVariant(variantId: number) {
		return navigate({
			search: { variantId },
			state: true,
			replace: true,
			resetScroll: false,
		});
	}
	const initialVariantId = useLocation({
		select: (location) => location.state.variantId,
	});
	const {
		data: product,
		isPending,
		error,
		refetch,
	} = useProductQuery(productId);
	return (
		<>
			<SiteHeader />
			<main className="page-width mx-auto max-w-[1550px] pb-14">
				<div className="flex min-h-16 flex-wrap items-center gap-x-3 gap-y-1 py-3 text-sm md:gap-x-5 md:min-h-20">
					{!isUndefined(initialVariantId) && history.canGoBack() ? (
						<Button
							variant="link"
							className="px-0"
							onClick={() => history.back()}
						>
							<ArrowLeft />
							Volver a productos
						</Button>
					) : (
						<Link
							to="/"
							className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
						>
							<ArrowLeft aria-hidden className="size-4" />
							Volver a productos
						</Link>
					)}
					{product && (
						<p className="flex items-center gap-2 border-l pl-3 text-muted-foreground md:pl-5">
							{product.model.collection === "women" ? "Mujer" : "Hombre"}
							<span aria-hidden className="text-muted-foreground/60">
								/
							</span>
							<span className="font-semibold text-foreground">
								{product.category.name}
							</span>
						</p>
					)}
				</div>
				{error && <RetryAlert message={error.message} onRetry={refetch} />}
				{product === null && (
					<h1 className="py-16 text-center text-2xl font-semibold">
						Producto no encontrado
					</h1>
				)}
				<div
					aria-busy={isPending}
					className="grid items-start gap-7 md:grid-cols-[minmax(0,1.26fr)_minmax(0,1fr)] md:gap-[5vw]"
				>
					{isPending && <ProductInfo.Skeleton />}
					{product && (
						<ProductInfo
							product={product}
							selectedId={variantId ?? initialVariantId}
							onSelect={selectVariant}
						/>
					)}
				</div>
			</main>
		</>
	);
}
