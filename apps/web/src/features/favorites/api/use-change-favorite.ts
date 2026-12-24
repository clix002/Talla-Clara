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
			await Promise.all([
				cache.invalidateQueries({ queryKey: productKeys.lists({ userId }) }),
				cache.invalidateQueries({
					queryKey: productKeys.detail({ productId, userId }),
				}),
				cache.invalidateQueries({
					queryKey: favoriteKeys.products({ userId }),
				}),
			]);
		},
		onError: () =>
			toast.error(
				"No se pudieron actualizar tus favoritos. Inténtalo de nuevo.",
			),
	});
}
