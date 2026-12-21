import type { ProductsSearch } from "@talla-clara/shared/schemas/products";
import { getRouteApi } from "@tanstack/react-router";

const route = getRouteApi("/");

export function useProductFilters() {
	const filters = route.useSearch();
	const navigate = route.useNavigate();

	function updateFilters(changes: ProductsSearch, replace = false) {
		return navigate({
			search: (previous) => ({ ...previous, ...changes }),
			replace,
			resetScroll: false,
		});
	}

	function resetFilters() {
		return navigate({ search: {} });
	}

	return { filters, updateFilters, resetFilters };
}
