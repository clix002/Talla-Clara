import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ChangeFavorite } from "@/features/favorites/types";
import { client } from "@/lib/api";
import { favoriteKeys, productKeys } from "@/lib/query-keys";

const favorites = client.api.favorites;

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
		onSuccess: async (_, { userId, productId }) => {
			const lists = { queryKey: productKeys.lists({ userId }) };
			const detail = { queryKey: productKeys.detail({ productId, userId }) };
			const favoritesList = { queryKey: favoriteKeys.products({ userId }) };
			await Promise.all([
				cache.cancelQueries(lists),
				cache.cancelQueries(detail),
				cache.cancelQueries(favoritesList),
			]);
			await Promise.all([
				cache.invalidateQueries(lists),
				cache.invalidateQueries(detail),
				cache.invalidateQueries(favoritesList),
			]);
		},
		onError: () =>
			toast.error(
				"No se pudieron actualizar tus favoritos. Inténtalo de nuevo.",
			),
	});
}
