import { productListSchema } from "@talla-clara/shared/schemas/product-list.schema";
import {
	useInfiniteQuery,
	useMutation,
	useMutationState,
	useQueryClient,
} from "@tanstack/react-query";
import { isPlainObject } from "es-toolkit";
import { toast } from "sonner";
import type { User } from "@/features/auth/client";
import type { ChangeFavorite } from "@/features/favorites/types";
import { updateFavorite } from "@/features/favorites/update-favorite";
import type { Product } from "@/features/products/types";
import { client, withSignal } from "@/lib/api";
import { infinitePageOptions, selectPageDocs } from "@/lib/infinite-pages";
import { favoriteKeys } from "@/lib/query-keys";

const favorites = client.api.favorites;

export function useFavoriteProducts(userId?: User["id"]) {
	return useInfiniteQuery({
		queryKey: favoriteKeys.products({ userId }),
		enabled: !!userId,
		...infinitePageOptions,
		queryFn: async ({ pageParam, signal }) => {
			const response = await favorites.products.$get(
				{ query: { page: pageParam } },
				withSignal(signal),
			);
			if (!response.ok) throw new Error("No se pudieron cargar tus favoritos.");
			return productListSchema.parse(await response.json());
		},
		select: selectPageDocs,
	});
}

export function useFavoriteChange(
	productId: Product["id"],
	userId?: User["id"],
) {
	const changes = useMutationState({
		filters: { mutationKey: favoriteKeys.change, status: "pending" },
		select: ({ state: { variables } }) => {
			if (!isPlainObject(variables)) return;
			if (variables.userId === userId && variables.productId === productId)
				return variables.save === true;
		},
	});
	return changes.findLast((save) => save !== undefined);
}

export function useChangeFavorite() {
	const cache = useQueryClient();
	return useMutation({
		mutationKey: favoriteKeys.change,
		mutationFn: async ({ productId, save }: ChangeFavorite) => {
			const endpoint = favorites[":productId"];
			const param = { productId };
			const result = save
				? await endpoint.$put({ param })
				: await endpoint.$delete({ param });
			if (!result.ok)
				throw new Error("No se pudieron actualizar tus favoritos.");
		},
		onSuccess: async (_, change) => {
			await updateFavorite(cache, change);
			await cache.invalidateQueries({
				queryKey: favoriteKeys.products({ userId: change.userId }),
			});
		},
		onError: () =>
			toast.error(
				"No se pudieron actualizar tus favoritos. Inténtalo de nuevo.",
			),
	});
}
