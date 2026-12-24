import { defineRelationsPart } from "drizzle-orm";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";

export const sizesRelations = defineRelationsPart({ sizes, variants }, (r) => ({
	sizes: {
		variants: r.many.variants({ from: r.sizes.id, to: r.variants.sizeId }),
	},
}));
