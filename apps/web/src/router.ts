import { createRouter } from "@tanstack/react-router";
import { indexRoute } from "./routes";
import { productDetailRoute } from "./routes/product-detail";
import { rootRoute } from "./routes/root";

export const router = createRouter({
	routeTree: rootRoute.addChildren([indexRoute, productDetailRoute]),
	scrollRestoration: true,
});

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}
