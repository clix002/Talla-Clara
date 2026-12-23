import {
	type ProductFilters,
	productApiFiltersSchema,
} from "@talla-clara/shared/schemas/product-filters.schema";
import type { RelationsFilter } from "drizzle-orm";
import { EmptyFilter } from "drizzle-orm/relations";
import { isUndefined } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";
import type { z } from "zod";
import type { relations } from "@/db/relations";

type ProductWhere = RelationsFilter<
	typeof relations.products,
	typeof relations
>;

export function productFilters(
	input: z.input<typeof productApiFiltersSchema>,
): ProductWhere {
	const filters = productApiFiltersSchema.parse(input);
	return {
		id: { in: filters.ids ?? EmptyFilter },
		name: matchName(filters.search),
		categoryId: { in: filters.categories ?? EmptyFilter },
		model: { collection: filters.collection ?? EmptyFilter },
		variants: variantFilters(filters) ?? true,
	};
}

// Apply the same conditions to product eligibility and the variants returned.
export function variantFilters({
	colors = [],
	sizes = [],
	minPriceCents,
	maxPriceCents,
}: ProductFilters):
	| RelationsFilter<typeof relations.variants, typeof relations>
	| undefined {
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
