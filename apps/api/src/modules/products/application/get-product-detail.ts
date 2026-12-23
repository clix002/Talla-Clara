import type { ProductDetail } from "@talla-clara/shared/schemas/product-detail.schema";
import { isEmpty } from "es-toolkit/compat";
import { findProductById } from "@/modules/products/infrastructure/repository";
import {
	productAssetUrl,
	productImageUrls,
} from "@/modules/products/presentation/asset-url";

export async function getProductDetail(
	id: string,
): Promise<ProductDetail | undefined> {
	const row = await findProductById(id);
	if (!row || isEmpty(row.variants)) return;
	const { imageKey, images, model, ...product } = row;
	const glbUrl = productAssetUrl(model.glbKey);
	const zonesUrl = productAssetUrl(model.zonesKey);
	if (!glbUrl || !zonesUrl) throw new Error("Archivos del modelo inválidos");
	return {
		...product,
		imageUrl: productAssetUrl(imageKey),
		images: productImageUrls(images),
		model: { collection: model.collection, glbUrl, zonesUrl },
	};
}
