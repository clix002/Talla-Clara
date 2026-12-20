import { defineRelationsPart } from "drizzle-orm";
import { categories } from "@/db/schemas/categories";
import { models } from "@/db/schemas/models";
import { products } from "@/db/schemas/products";
import { variants } from "@/db/schemas/variants";

export const productsRelations = defineRelationsPart(
	{ products, models, categories, variants },
	(r) => ({
		products: {
			model: r.one.models({
				from: r.products.modelId,
				to: r.models.id,
				optional: false,
			}),
			category: r.one.categories({
				from: r.products.categoryId,
				to: r.categories.id,
				optional: false,
			}),
			variants: r.many.variants({
				from: r.products.id,
				to: r.variants.productId,
			}),
		},
	}),
);
