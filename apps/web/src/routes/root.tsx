import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

export const rootRoute = createRootRoute({
	component: () => (
		<main className="grid min-h-dvh place-items-center bg-stone-100 p-5">
			<Outlet />
		</main>
	),
	notFoundComponent: () => <Link to="/">Volver al contador</Link>,
});
