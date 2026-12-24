import { useMutationState } from "@tanstack/react-query";
import type { User } from "@/features/auth/client";
import { changeFavoriteSchema } from "@/features/favorites/types";
import type { Product } from "@/features/products/types";
import { favoriteKeys } from "@/lib/query-keys";

export function useFavoriteChange(
	productId: Product["id"],
	userId?: User["id"],
) {
	const changes = useMutationState({
		filters: { mutationKey: favoriteKeys.change, status: "pending" },
		select: ({ state: { variables } }) => {
			const parsed = changeFavoriteSchema.safeParse(variables);
			if (!parsed.success) return;
			if (parsed.data.userId === userId && parsed.data.productId === productId)
				return parsed.data.save;
		},
	});
	return changes.findLast((save) => save !== undefined);
}
