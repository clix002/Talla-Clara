import type { Product } from "@/features/products/types";

const PENDING_FAVORITE = "favorite-after-login";

export function rememberFavorite(productId: Product["id"]) {
	sessionStorage.setItem(PENDING_FAVORITE, productId);
}

export function clearPendingFavorite() {
	sessionStorage.removeItem(PENDING_FAVORITE);
}

/** Consume el pendiente una sola vez, incluso si el login se canceló. */
export function takePendingFavorite() {
	const productId = sessionStorage.getItem(PENDING_FAVORITE);
	if (productId) clearPendingFavorite();
	return productId;
}
