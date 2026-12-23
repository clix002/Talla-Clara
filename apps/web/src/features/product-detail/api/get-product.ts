import { productDetailSchema } from "@talla-clara/shared/schemas/product-detail.schema";
import { client, withSignal } from "@/lib/api";

export async function getProduct(productId: string, signal: AbortSignal) {
	const response = await client.api.products[":productId"].$get(
		{ param: { productId } },
		withSignal(signal),
	);
	if (response.status === 404) return null;
	if (!response.ok) throw new Error("No se pudo cargar el producto.");
	return productDetailSchema.parse(await response.json());
}
