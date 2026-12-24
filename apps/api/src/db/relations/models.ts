import { defineRelationsPart } from "drizzle-orm";
import { models } from "@/db/schemas/models";
import { products } from "@/db/schemas/products";

export const modelsRelations = defineRelationsPart(
	{ models, products },
	(r) => ({
		models: {
			products: r.many.products({ from: r.models.id, to: r.products.modelId }),
		},
	}),
);
