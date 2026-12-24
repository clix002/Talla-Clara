import { useAccount } from "@/features/auth/auth-provider";
import { useChangeFavorite } from "@/features/favorites/api/use-change-favorite";
import { useFavoriteChange } from "@/features/favorites/api/use-favorite-change";
import {
	clearPendingFavorite,
	rememberFavorite,
} from "@/features/favorites/pending-favorite";
import type { Product } from "@/features/products/types";

interface FavoriteSelection {
	productId: Product["id"];
	saved: boolean;
}

export function useFavorite({ productId, saved }: FavoriteSelection) {
	const { user, login, loading } = useAccount();
	const { mutate } = useChangeFavorite();
	const pendingSave = useFavoriteChange(productId, user?.id);

	function toggleFavorite() {
		if (!user) {
			rememberFavorite(productId);
			return login({ onCancel: clearPendingFavorite });
		}
		mutate({ productId, userId: user.id, save: !saved });
	}

	return {
		isFavorite: pendingSave ?? saved,
		disabled: loading || pendingSave !== undefined,
		toggleFavorite,
	};
}
