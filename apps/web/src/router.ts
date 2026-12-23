import { createRouter } from "@tanstack/react-router";
import { indexRoute } from "@/routes";
import { fittingRoomRoute } from "@/routes/fitting-room";
import { productDetailRoute } from "@/routes/product-detail";
import { rootRoute } from "@/routes/root";

export const router = createRouter({
	routeTree: rootRoute.addChildren([
		indexRoute,
		productDetailRoute,
		fittingRoomRoute,
	]),
	scrollRestoration: true,
});

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}
