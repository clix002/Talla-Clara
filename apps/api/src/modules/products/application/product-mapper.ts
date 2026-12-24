import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";
import { uniqBy } from "es-toolkit";
import {
	productAssetUrl,
	productImageUrls,
} from "@/modules/products/application/asset-url";
import type { paginateProducts } from "@/modules/products/infrastructure/repository";

export function toProductList({
	docs: products,
	info,
}: Awaited<ReturnType<typeof paginateProducts>>): ProductList {
	const docs = products.map(({ imageKey, images, variants, ...product }) => {
		const [cheapest] = variants;
		const imageUrls = productImageUrls(images);
		const colors = uniqBy(
			variants.map(({ color }) => color),
			(color) => color.id,
		);
		const sizes = uniqBy(
			variants.map(({ size }) => size),
			(size) => size.id,
		);

		return {
			...product,
			images: imageUrls,
			imageUrl: imageUrls[cheapest.color.id] ?? productAssetUrl(imageKey),
			defaultVariant: cheapest,
			colors,
			sizes,
		};
	});

	return { docs, info };
}
