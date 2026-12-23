import type { DBQueryConfigRoot } from "drizzle-orm";
import { EmptyFilter } from "drizzle-orm/relations";
import type { relations } from "@/db/relations";
import type { VariantWhere } from "@/modules/products/infrastructure/filters";

type ProductQuery = DBQueryConfigRoot<
	"many",
	typeof relations,
	typeof relations.products
>;

export const productColumns = {
	id: true,
	name: true,
	imageKey: true,
	modelId: true,
	slot: true,
} satisfies ProductQuery["columns"];

export function productRelations(variantWhere?: VariantWhere) {
	return {
		category: { columns: { id: true, name: true } },
		images: { columns: { colorId: true, imageKey: true } },
		variants: {
			where: variantWhere ?? EmptyFilter,
			columns: { id: true, priceCents: true, currency: true, stock: true },
			orderBy: { priceCents: "asc", id: "asc" },
			with: {
				color: { columns: { id: true, name: true, hex: true } },
				size: { columns: { id: true, system: true, label: true } },
			},
		},
	} satisfies ProductQuery["with"];
}
