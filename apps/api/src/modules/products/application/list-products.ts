import type { ProductList } from "@talla-clara/shared/schemas/products";
import { uniqBy } from "es-toolkit";
import type { PageQuery } from "@/db/pagination/paginate";
import { listProducts } from "@/modules/products/infrastructure/repository";
import { productImageUrl } from "@/modules/products/presentation/image-url";

export async function getProductList(
	params: PageQuery<"products">,
): Promise<ProductList> {
	const { items: products, pagination: info } = await listProducts(params);

	const docs = products.map(({ imageKey, variants, ...product }) => {
		const [cheapest] = variants;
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
			imageUrl: productImageUrl(imageKey),
			variantId: cheapest.id,
			priceCents: cheapest.priceCents,
			currency: cheapest.currency,
			colors,
			sizes,
		};
	});

	return { docs, info };
}
