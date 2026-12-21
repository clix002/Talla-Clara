import { EmptyFilter } from "drizzle-orm/relations";
import { type PageQuery, paginate } from "@/db/pagination/paginate";
import { variantFilters } from "@/modules/products/infrastructure/filters";

export function listProducts(params: PageQuery<"products"> = {}) {
	const where = variantFilters(params);
	return paginate("products", params, {
		columns: { id: true, name: true, imageKey: true },
		with: {
			category: true,
			variants: {
				where: where ?? EmptyFilter,
				columns: { priceCents: true, currency: true },
				orderBy: { priceCents: "asc", id: "asc" },
				with: { color: true, size: true },
			},
		},
	});
}
