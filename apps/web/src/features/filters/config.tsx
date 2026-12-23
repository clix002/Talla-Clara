import type { ProductOptions } from "@talla-clara/shared/schemas/products";
import { CategoryFilter } from "@/features/filters/components/fields/category-filter";
import { ColorFilter } from "@/features/filters/components/fields/color-filter";
import { PriceFilter } from "@/features/filters/components/fields/price-filter";
import { SizeFilter } from "@/features/filters/components/fields/size-filter";

export function getProductFilters({
	categories,
	colors,
	sizes,
	maxPriceCents,
}: ProductOptions) {
	return [
		{
			key: "categories",
			label: "Categoría",
			field: <CategoryFilter categories={categories} />,
		},
		{
			key: "sizes",
			label: "Talla",
			field: <SizeFilter categories={categories} sizes={sizes} />,
		},
		{
			key: "colors",
			label: "Color",
			field: <ColorFilter colors={colors} />,
		},
		{
			key: "price",
			label: "Precio",
			field: <PriceFilter maxPriceCents={maxPriceCents} />,
		},
	] as const;
}
