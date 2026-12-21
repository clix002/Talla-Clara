import type {
	ChangeSearch,
	ProductOptions,
	ProductsSearch,
} from "@talla-clara/shared/schemas/products";

import type { Nullable } from "@talla-clara/shared/utils/nullable";
import type { ComponentType } from "react";

export interface FilterControls {
	filters: ProductsSearch;
	onChange: ChangeSearch;
}

export interface FilterFieldProps extends FilterControls {
	options: ProductOptions;
}

export interface FilterConfig {
	key: "categories" | "sizes" | "colors" | "price";
	label: string;
	Field: ComponentType<FilterFieldProps>;
}

export type SizeOptions = Pick<ProductOptions, "categories" | "sizes">;
export type Size = ProductOptions["sizes"][number];

export interface SizeGroupConfig {
	system: string;
	title: Nullable<string>;
	order: (size: Size) => number;
}
