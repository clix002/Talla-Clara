import type { ProductsSearch } from "@talla-clara/shared/schemas/product-filters.schema";
import { getRouteApi } from "@tanstack/react-router";
import { isUndefined, omitBy } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";

export type FilterPath = "/" | "/fitting-room";

export function useProductFilters(path: FilterPath) {
	const route = getRouteApi(path);
	const filters = route.useSearch();
	const navigate = route.useNavigate();
	const { search, ...selected } = filters;
	const hasFilters = !isEmpty(omitBy(selected, isUndefined));

	function updateFilters(changes: ProductsSearch, replace = false) {
		return navigate({
			search: (previous) => ({ ...previous, ...changes }),
			replace,
			resetScroll: false,
		});
	}

	function clearFilters() {
		return navigate({ search: { search }, resetScroll: false });
	}

	function resetFilters() {
		return navigate({ search: {}, resetScroll: false });
	}

	return { filters, updateFilters, clearFilters, resetFilters, hasFilters };
}
