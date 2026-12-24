import { productsSearchSchema } from "@talla-clara/shared/schemas/product-filters.schema";
import { createRoute } from "@tanstack/react-router";
import { FiltersProvider } from "@/features/filters";
import { ProductsPage } from "@/features/products";
import { rootRoute } from "@/routes/root";

export const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	validateSearch: productsSearchSchema,
	component: () => (
		<FiltersProvider path="/">
			<ProductsPage />
		</FiltersProvider>
	),
});
