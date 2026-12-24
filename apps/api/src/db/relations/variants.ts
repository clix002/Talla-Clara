import { defineRelationsPart } from "drizzle-orm";
import { colors } from "@/db/schemas/colors";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";

export const variantsRelations = defineRelationsPart(
	{ variants, products, colors, sizes },
	(r) => ({
		variants: {
			product: r.one.products({
				from: r.variants.productId,
				to: r.products.id,
				optional: false,
			}),
			color: r.one.colors({
				from: r.variants.colorId,
				to: r.colors.id,
				optional: false,
			}),
			size: r.one.sizes({
				from: r.variants.sizeId,
				to: r.sizes.id,
				optional: false,
			}),
		},
	}),
);
