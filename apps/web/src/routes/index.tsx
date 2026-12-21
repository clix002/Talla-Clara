import { productsSearchSchema } from "@talla-clara/shared/schemas/products";
import { createRoute } from "@tanstack/react-router";
import { ProductsPage } from "@/features/products";
import { rootRoute } from "./root";

export const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	validateSearch: productsSearchSchema,
	component: ProductsPage,
});
