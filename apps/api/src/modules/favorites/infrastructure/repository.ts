import type { Pagination } from "@talla-clara/shared/schemas/pagination.schema";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { createPaginator } from "@/db/pagination/paginate";
import type { Transaction } from "@/db/read-transaction";
import type { UserId } from "@/db/schemas/auth";
import { favorites } from "@/db/schemas/favorites";
import type { ProductId } from "@/db/schemas/products";
import { variants } from "@/db/schemas/variants";
import { queryProductPage } from "@/modules/products/infrastructure/repository";

export interface FavoritePage extends Pagination {
	userId: UserId;
}

export function queryFavoriteProducts(
	tx: Transaction,
	{ userId }: FavoritePage,
) {
	return queryProductPage(tx, {
		where: { favorites: { userId }, variants: true },
		isFavorite: () => sql<boolean>`true`,
	});
}

export const paginateFavoriteProducts = createPaginator(queryFavoriteProducts);

export async function saveFavorite(userId: UserId, productId: ProductId) {
	return db.transaction(async (tx) => {
		const [variant] = await tx
			.select({ id: variants.id })
			.from(variants)
			.where(eq(variants.productId, productId))
			.limit(1)
			.for("key share");
		if (!variant) return false;
		await tx
			.insert(favorites)
			.values({ userId, productId })
			.onConflictDoNothing();
		return true;
	});
}

export function removeFavorite(userId: UserId, productId: ProductId) {
	return db
		.delete(favorites)
		.where(
			and(eq(favorites.userId, userId), eq(favorites.productId, productId)),
		);
}
