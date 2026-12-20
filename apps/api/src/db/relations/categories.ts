import { defineRelationsPart } from "drizzle-orm";
import { categories } from "@/db/schemas/categories";
import { products } from "@/db/schemas/products";

export const categoriesRelations = defineRelationsPart(
	{ categories, products },
	(r) => ({
		categories: {
			products: r.many.products({
				from: r.categories.id,
				to: r.products.categoryId,
			}),
		},
	}),
);
