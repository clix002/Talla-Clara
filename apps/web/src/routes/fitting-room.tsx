import { productsSearchSchema } from "@talla-clara/shared/schemas/product-filters.schema";
import { createRoute, stripSearchParams } from "@tanstack/react-router";
import { FiltersProvider } from "@/features/filters";
import { FittingRoomPage } from "@/features/fitting-room/fitting-room-page";
import type { FittingItem } from "@/features/fitting-room/outfit";
import { rootRoute } from "@/routes/root";

declare module "@tanstack/react-router" {
	interface HistoryState {
		fittingItem?: FittingItem;
	}
}

export const fittingRoomRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/fitting-room",
	validateSearch: productsSearchSchema,
	search: { middlewares: [stripSearchParams(["collection"])] },
	component: () => (
		<FiltersProvider path="/fitting-room">
			<FittingRoomPage />
		</FiltersProvider>
	),
});
