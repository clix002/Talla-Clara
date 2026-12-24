import { defineRelationsPart } from "drizzle-orm";
import { categories } from "@/db/schemas/categories";
import { favorites } from "@/db/schemas/favorites";
import { models } from "@/db/schemas/models";
import { productImages } from "@/db/schemas/product-images";
import { productMeasurements } from "@/db/schemas/product-measurements";
import { products } from "@/db/schemas/products";
import { variants } from "@/db/schemas/variants";

export const productsRelations = defineRelationsPart(
	{
		products,
		favorites,
		models,
		categories,
		variants,
		productImages,
		productMeasurements,
	},
	(r) => ({
		favorites: {
			product: r.one.products({
				from: r.favorites.productId,
				to: r.products.id,
				optional: false,
			}),
		},
		productMeasurements: {
			product: r.one.products({
				from: r.productMeasurements.productId,
				to: r.products.id,
				optional: false,
			}),
		},
		productImages: {
			product: r.one.products({
				from: r.productImages.productId,
				to: r.products.id,
				optional: false,
			}),
		},
		products: {
			favorites: r.many.favorites({
				from: r.products.id,
				to: r.favorites.productId,
			}),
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
			measurements: r.many.productMeasurements({
				from: r.products.id,
				to: r.productMeasurements.productId,
			}),
			images: r.many.productImages({
				from: r.products.id,
				to: r.productImages.productId,
			}),
			variants: r.many.variants({
				from: r.products.id,
				to: r.variants.productId,
			}),
		},
	}),
);
