import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import type { ProductOptionsQuery } from "@talla-clara/shared/schemas/product-options.schema";
import type { User } from "@/features/auth/client";
import type { Product } from "@/features/products/types";

interface Viewer {
	userId: User["id"] | undefined;
}

interface ProductDetailKey extends Viewer {
	productId: Product["id"];
}

interface ProductListKey extends Viewer {
	filters: ProductFilters;
	page?: number;
}

const PRODUCTS = "products";

export const productKeys = {
	detail: ({ productId, userId }: ProductDetailKey) =>
		[PRODUCTS, "detail", userId, productId] as const,
	lists: ({ userId }: Viewer) => [PRODUCTS, "list", userId] as const,
	list: ({ filters, userId, page }: ProductListKey) =>
		page === undefined
			? ([...productKeys.lists({ userId }), filters] as const)
			: ([...productKeys.lists({ userId }), filters, page] as const),
	options: (query: ProductOptionsQuery) =>
		[PRODUCTS, "options", query] as const,
};

export const adminKeys = {
	all: ["admin"] as const,
	users: () => [...adminKeys.all, "users"] as const,
};

export const favoriteKeys = {
	all: ["favorites"] as const,
	change: ["favorites", "change"] as const,
	products: ({ userId }: Viewer) =>
		[...favoriteKeys.all, userId, "products"] as const,
};
