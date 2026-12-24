import { createRoute } from "@tanstack/react-router";
import { ProtectedPage } from "@/features/auth/protected-page";
import { FavoritesPage } from "@/features/favorites/favorites-page";
import { rootRoute } from "@/routes/root";

export const favoritesRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/favorites",
	component: () => (
		<ProtectedPage>
			<FavoritesPage />
		</ProtectedPage>
	),
});
