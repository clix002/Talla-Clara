import { createRoute } from "@tanstack/react-router";
import { CounterCard } from "@/features/counter";
import { rootRoute } from "./root";

export const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/",
	component: CounterCard,
});
