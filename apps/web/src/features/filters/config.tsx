import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import type { ProductOptions } from "@talla-clara/shared/schemas/product-options.schema";
import type { ReactNode } from "react";
import { CategoryFilter } from "@/features/filters/components/fields/category-filter";
import { ColorFilter } from "@/features/filters/components/fields/color-filter";
import {
	getPriceSummary,
	PriceFilter,
} from "@/features/filters/components/fields/price-filter";
import { SizeFilter } from "@/features/filters/components/fields/size-filter";

export const compactFilterKey = "categories";

interface FilterDefinition {
	key: string;
	label: string;
	field: ReactNode;
	getSummary?: (filters: ProductFilters) => string | undefined;
}

export function getProductFilters({
	categories,
	colors,
	sizeGroups,
	maxPriceCents,
}: ProductOptions): FilterDefinition[] {
	return [
		{
			key: compactFilterKey,
			label: "Categoría",
			field: <CategoryFilter categories={categories} />,
		},
		{
			key: "sizes",
			label: "Talla",
			field: <SizeFilter sizeGroups={sizeGroups} />,
		},
		{
			key: "colors",
			label: "Color",
			field: <ColorFilter colors={colors} />,
		},
		{
			key: "price",
			label: "Precio",
			getSummary: getPriceSummary,
			field: <PriceFilter maxPriceCents={maxPriceCents} />,
		},
	];
}
