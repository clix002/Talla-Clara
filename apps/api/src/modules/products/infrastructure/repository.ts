import type { Pagination } from "@talla-clara/shared/schemas/pagination.schema";
import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import { type SQL, sql } from "drizzle-orm";
import { db } from "@/db";
import { createPaginator, type PageBounds } from "@/db/pagination/paginate";
import type { Transaction } from "@/db/read-transaction";
import type { UserId } from "@/db/schemas/auth";
import type { ProductId, products } from "@/db/schemas/products";
import { favoriteStatus } from "@/modules/favorites/infrastructure/favorite-status";
import {
	type ProductWhere,
	productFilters,
	type VariantWhere,
} from "@/modules/products/infrastructure/filters";
import {
	productColumns,
	productRelations,
} from "@/modules/products/infrastructure/product-selection";

export interface ProductPage extends Pagination, ProductFilters {
	viewerId?: UserId;
}

export function queryProducts(tx: Transaction, params: ProductPage) {
	return queryProductPage(tx, {
		...productFilters(params),
		isFavorite: favoriteStatus(params.viewerId),
	});
}

export const paginateProducts = createPaginator(queryProducts);

interface ProductSelection {
	where: ProductWhere;
	variantWhere?: VariantWhere;
	isFavorite: (product: typeof products) => SQL<boolean>;
}

export async function queryProductPage(
	tx: Transaction,
	{ where, variantWhere, isFavorite }: ProductSelection,
) {
	const matches = tx.query.products.findMany({ columns: { id: true }, where });
	const total = await tx.$count(sql`(${matches.getSQL()}) as matched`);
	return {
		total,
		findMany: (bounds: PageBounds) =>
			tx.query.products.findMany({
				...bounds,
				where,
				orderBy: { id: "asc" },
				extras: { isFavorite },
				columns: productColumns,
				with: productRelations(variantWhere),
			}),
	};
}

export function findProductById(id: ProductId, viewerId?: UserId) {
	return db.query.products.findFirst({
		where: { id },
		extras: { isFavorite: favoriteStatus(viewerId) },
		columns: { ...productColumns, description: true },
		with: {
			measurements: {
				columns: { sizeId: true, centimeters: true, isExample: true },
			},
			model: { columns: { collection: true, glbKey: true, zonesKey: true } },
			...productRelations(),
		},
	});
}
