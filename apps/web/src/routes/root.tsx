import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
export const rootRoute = createRootRoute({
	component: Outlet,
	notFoundComponent: () => <Link to="/">Volver a productos</Link>,
});
