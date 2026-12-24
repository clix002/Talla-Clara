import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import type { RelationsFilter } from "drizzle-orm";
import { EmptyFilter } from "drizzle-orm/relations";
import { isUndefined } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";
import type { relations } from "@/db/relations";

export type ProductWhere = RelationsFilter<
	typeof relations.products,
	typeof relations
>;

export type VariantWhere = RelationsFilter<
	typeof relations.variants,
	typeof relations
>;

export function productFilters(filters: ProductFilters) {
	const variants = variantFilters(filters);
	const where: ProductWhere = {
		name: matchName(filters.search),
		categoryId: { in: filters.categories ?? EmptyFilter },
		model: { collection: filters.collection ?? EmptyFilter },
		variants: variants ?? true,
	};
	return { where, variantWhere: variants };
}

// Apply the same conditions to product eligibility and the variants returned.
function variantFilters({
	colors = [],
	sizes = [],
	minPriceCents,
	maxPriceCents,
}: ProductFilters): VariantWhere | undefined {
	if (
		isEmpty(colors) &&
		isEmpty(sizes) &&
		isUndefined(minPriceCents) &&
		isUndefined(maxPriceCents)
	)
		return undefined;
	return {
		colorId: { in: isEmpty(colors) ? EmptyFilter : colors },
		sizeId: { in: isEmpty(sizes) ? EmptyFilter : sizes },
		priceCents: {
			gte: minPriceCents ?? EmptyFilter,
			lte: maxPriceCents ?? EmptyFilter,
		},
	};
}

function matchName(search?: string) {
	return search
		? { ilike: `%${search.replace(/[\\%_]/g, "\\$&")}%` }
		: EmptyFilter;
}
