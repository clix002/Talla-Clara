import type { Pagination } from "@talla-clara/shared/schemas/pagination.schema";
import type { UserId } from "@/db/schemas/auth";
import type { ProductId } from "@/db/schemas/products";
import {
	paginateFavoriteProducts,
	removeFavorite,
	saveFavorite,
} from "@/modules/favorites/infrastructure/repository";
import { toProductList } from "@/modules/products/application/product-mapper";

export async function getFavoriteProducts(userId: UserId, page: Pagination) {
	return toProductList(await paginateFavoriteProducts({ ...page, userId }));
}

export function saveProductFavorite(userId: UserId, productId: ProductId) {
	return saveFavorite(userId, productId);
}

export function removeProductFavorite(userId: UserId, productId: ProductId) {
	return removeFavorite(userId, productId);
}
