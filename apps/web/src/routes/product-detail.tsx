import { productDetailSearchSchema } from "@talla-clara/shared/schemas/product-detail.schema";
import { createRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/features/product-detail/product-detail-page";
import { rootRoute } from "@/routes/root";

declare module "@tanstack/react-router" {
	interface HistoryState {
		variantId?: number;
	}
}

export const productDetailRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/products/$productId",
	validateSearch: productDetailSearchSchema,
	component: DetailRoute,
});

function DetailRoute() {
	const { productId } = productDetailRoute.useParams();
	return <ProductDetailPage key={productId} productId={productId} />;
}
