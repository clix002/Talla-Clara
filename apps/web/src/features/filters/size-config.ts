import { CLOTHING_ORDER, SIZE_SYSTEMS } from "./constants";
import type { SizeGroupConfig } from "./types";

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
