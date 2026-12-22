import type { ProductDetail } from "@talla-clara/shared/schemas/products";
import { isEmpty } from "es-toolkit/compat";
import { findProductById } from "@/modules/products/infrastructure/repository";
import { productImageUrl } from "@/modules/products/presentation/image-url";

export async function getProductDetail(
	id: string,
): Promise<ProductDetail | undefined> {
	const row = await findProductById(id);
	if (!row || isEmpty(row.variants)) return;
	const { imageKey, ...product } = row;
	return { ...product, imageUrl: productImageUrl(imageKey) };
}
