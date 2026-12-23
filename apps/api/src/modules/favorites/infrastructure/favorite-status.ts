import { sql } from "drizzle-orm";
import type { UserId } from "@/db/schemas/auth";
import { favorites } from "@/db/schemas/favorites";
import type { products } from "@/db/schemas/products";

export function favoriteStatus(viewerId?: UserId) {
	return (product: typeof products) =>
		viewerId
			? sql<boolean>`exists (
				select 1 from ${favorites}
				where ${favorites.userId} = ${viewerId}
				and ${favorites.productId} = ${product.id}
			)`
			: sql<boolean>`false`;
}
