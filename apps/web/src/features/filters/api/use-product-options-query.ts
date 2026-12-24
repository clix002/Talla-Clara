import { productOptionsSchema } from "@talla-clara/shared/schemas/product-options.schema";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { OPTIONS_STALE_TIME_MS } from "@/features/filters/constants";
import { useFilters } from "@/features/filters/filters-provider";
import { client, withSignal } from "@/lib/api";
import { productKeys } from "@/lib/query-keys";

export function useProductOptionsQuery() {
	const {
		filters: { categories, sizes },
	} = useFilters();
	const query = { categories, sizes };
	return useQuery({
		placeholderData: keepPreviousData,
		queryKey: productKeys.options(query),
		queryFn: async ({ signal }) => {
			const response = await client.api.products.options.$get(
				{ query },
				withSignal(signal),
			);
			if (!response.ok) throw new Error("No se pudieron cargar los filtros.");
			return productOptionsSchema.parse(await response.json());
		},
		staleTime: OPTIONS_STALE_TIME_MS,
	});
}
