import type { ProductOptions } from "@talla-clara/shared/schemas/products";
import type { Nullable } from "@talla-clara/shared/utils/nullable";

const SIZE_SYSTEMS = { clothing: "alpha", footwear: "EU" } as const;
const CLOTHING_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
export type Size = ProductOptions["sizes"][number];

export interface SizeGroupConfig {
	system: string;
	title: Nullable<string>;
	order: (size: Size) => number;
}

export const sizeGroups = {
	clothing: {
		system: SIZE_SYSTEMS.clothing,
		title: null,
		order: ({ label }) => CLOTHING_ORDER.indexOf(label),
	},
	footwear: {
		system: SIZE_SYSTEMS.footwear,
		title: `Calzado (${SIZE_SYSTEMS.footwear})`,
		order: ({ label }) => Number(label),
	},
} satisfies Record<keyof typeof SIZE_SYSTEMS, SizeGroupConfig>;
