import { useEffect } from "react";
import { useAccount } from "@/features/auth/auth-provider";
import { useChangeFavorite } from "@/features/favorites/api/use-change-favorite";
import { takePendingFavorite } from "@/features/favorites/pending-favorite";

export function usePendingFavorite() {
	const { user, loading } = useAccount();
	const { mutate } = useChangeFavorite();
	const userId = user?.id;

	useEffect(() => {
		if (loading || !userId) return;
		const productId = takePendingFavorite();
		if (productId) mutate({ userId, productId, save: true });
	}, [loading, userId, mutate]);
}
