import { EmptyFilter } from "drizzle-orm/relations";
import { db } from "@/db";
import { type PageQuery, paginate } from "@/db/pagination/paginate";
import { variantFilters } from "@/modules/products/infrastructure/filters";

const variantOrder = { priceCents: "asc", id: "asc" } as const;

export function listProducts(params: PageQuery<"products"> = {}) {
	const where = variantFilters(params);
	return paginate("products", params, {
		columns: {
			id: true,
			name: true,
			imageKey: true,
			modelId: true,
			slot: true,
		},
		with: {
			category: true,
			images: { columns: { colorId: true, imageKey: true } },
			variants: {
				where: where ?? EmptyFilter,
				columns: { id: true, priceCents: true, currency: true },
				orderBy: variantOrder,
				with: { color: true, size: true },
			},
		},
	});
}

export function findProductById(id: string) {
	return db.query.products.findFirst({
		where: { id },
		columns: { categoryId: false },
		with: {
			measurements: {
				columns: { sizeId: true, centimeters: true, isExample: true },
			},
			model: { columns: { collection: true, glbKey: true, zonesKey: true } },
			category: true,
			images: { columns: { colorId: true, imageKey: true } },
			variants: {
				columns: { id: true, priceCents: true, currency: true, stock: true },
				with: { color: true, size: true },
				orderBy: variantOrder,
			},
		},
	});
}
