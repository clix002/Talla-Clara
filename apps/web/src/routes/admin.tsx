import { createRoute } from "@tanstack/react-router";
import { AdminPage } from "@/features/admin/admin-page";
import { ProtectedPage } from "@/features/auth/protected-page";
import { rootRoute } from "@/routes/root";

export const adminRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/admin",
	component: () => (
		<ProtectedPage admin>
			<AdminPage />
		</ProtectedPage>
	),
});
