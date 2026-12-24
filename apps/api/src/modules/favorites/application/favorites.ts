import type { Pagination } from "@talla-clara/shared/schemas/pagination.schema";
import { paginate } from "@/db/pagination/registry";
import type { UserId } from "@/db/schemas/auth";
import { toProductList } from "@/modules/products/application/list-products";

export async function getFavoriteProducts(userId: UserId, page: Pagination) {
	return toProductList(await paginate.favorites({ ...page, userId }));
}
