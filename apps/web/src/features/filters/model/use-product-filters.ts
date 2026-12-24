import type { ProductsSearch } from "@talla-clara/shared/schemas/product-filters.schema";
import { getRouteApi } from "@tanstack/react-router";
import { isUndefined, omitBy } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";

export type FilterPath = "/" | "/fitting-room";

export function useProductFilters(path: FilterPath) {
	const route = getRouteApi(path);
	const { page, ...filters } = route.useSearch();
	const navigate = route.useNavigate();
	const { search, ...selected } = filters;
	const hasFilters = !isEmpty(omitBy(selected, isUndefined));

	function updateFilters(changes: ProductsSearch, replace = false) {
		return navigate({
			search: (previous) => ({
				...previous,
				...changes,
				page: changes.page,
			}),
			replace,
			resetScroll: false,
		});
	}

	function setPage(nextPage: number) {
		return navigate({
			search: (previous) => ({
				...previous,
				page: nextPage > 1 ? nextPage : undefined,
			}),
			resetScroll: true,
		});
	}

	function clearFilters() {
		return navigate({ search: { search }, resetScroll: false });
	}

	function resetFilters() {
		return navigate({ search: {}, resetScroll: false });
	}

	return {
		filters,
		page: page ?? 1,
		setPage,
		updateFilters,
		clearFilters,
		resetFilters,
		hasFilters,
	};
}
