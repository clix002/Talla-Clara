import { defineRelationsPart } from "drizzle-orm";
import { colors } from "@/db/schemas/colors";
import { variants } from "@/db/schemas/variants";

export const colorsRelations = defineRelationsPart(
	{ colors, variants },
	(r) => ({
		colors: {
			variants: r.many.variants({
				from: r.colors.id,
				to: r.variants.colorId,
			}),
		},
	}),
);
