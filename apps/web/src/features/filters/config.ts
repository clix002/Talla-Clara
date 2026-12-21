import { CategoryFilter } from "./components/fields/category-filter";
import { ColorFilter } from "./components/fields/color-filter";
import { PriceFilter } from "./components/fields/price-filter";
import { SizeFilter } from "./components/fields/size-filter";
import type { FilterConfig } from "./types";

export const productFilters = [
	{
		key: "categories",
		label: "Categoría",
		Field: CategoryFilter,
	},
	{
		key: "sizes",
		label: "Talla",
		Field: SizeFilter,
	},
	{
		key: "colors",
		label: "Color",
		Field: ColorFilter,
	},
	{
		key: "price",
		label: "Precio",
		Field: PriceFilter,
	},
] satisfies FilterConfig[];
