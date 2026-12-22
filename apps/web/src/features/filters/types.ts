import type {
	ChangeSearch,
	ProductOptions,
	ProductsSearch,
} from "@talla-clara/shared/schemas/products";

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
