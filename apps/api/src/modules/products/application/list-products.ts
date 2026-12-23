import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";
import { uniqBy } from "es-toolkit";
import type { PageQuery } from "@/db/pagination/paginate";
import { listProducts } from "@/modules/products/infrastructure/repository";
import {
	productAssetUrl,
	productImageUrls,
} from "@/modules/products/presentation/asset-url";

export async function getProductList(
	params: PageQuery<"products">,
): Promise<ProductList> {
	const { items: products, pagination: info } = await listProducts(params);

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
			variantId: cheapest.id,
			priceCents: cheapest.priceCents,
			currency: cheapest.currency,
			colors,
			sizes,
		};
	});

	return { docs, info };
}
