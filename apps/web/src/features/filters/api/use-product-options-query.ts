import { productOptionsSchema } from "@talla-clara/shared/schemas/products";
import { useQuery } from "@tanstack/react-query";
import { OPTIONS_STALE_TIME_MS } from "@/features/filters/constants";
import { client, withSignal } from "@/lib/api";
import { productKeys } from "@/lib/query-keys";

export function useProductOptionsQuery() {
	return useQuery({
		queryKey: productKeys.options,
		queryFn: async ({ signal }) => {
			const response = await client.api.products.options.$get(
				{},
				withSignal(signal),
			);
			if (!response.ok) throw new Error("No se pudieron cargar los filtros.");
			return productOptionsSchema.parse(await response.json());
		},
		staleTime: OPTIONS_STALE_TIME_MS,
	});
}
