import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";
import { uniqBy } from "es-toolkit";
import { paginate } from "@/db/pagination/registry";
import type { ProductPage } from "@/modules/products/infrastructure/repository";
import {
	productAssetUrl,
	productImageUrls,
} from "@/modules/products/presentation/asset-url";

export async function getProductList(
	params: ProductPage,
): Promise<ProductList> {
	return toProductList(await paginate.products(params));
}

export function toProductList({
	docs: products,
	info,
}: Awaited<ReturnType<typeof paginate.products>>): ProductList {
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
