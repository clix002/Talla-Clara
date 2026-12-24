import type { ProductVariant } from "@talla-clara/shared/schemas/product-detail.schema";
import type { Product } from "@/features/products/types";

export type FittingItem = Pick<Product, "id" | "modelId" | "slot"> & {
	variantId: ProductVariant["id"];
} & Pick<ProductVariant, "color" | "size" | "priceCents" | "currency">;

export interface Outfit {
	anchor: FittingItem;
	items: FittingItem[];
}

export function toItem(product: Product): FittingItem {
	const { id, modelId, slot, defaultVariant } = product;
	const { id: variantId, color, size, priceCents, currency } = defaultVariant;
	return { id, modelId, slot, variantId, color, size, priceCents, currency };
}

export function initialOutfit(
	products: Product[],
	selected?: FittingItem,
): Outfit | undefined {
	if (selected) return { anchor: selected, items: [selected] };
	const first = products[0];
	if (!first) return;
	return { anchor: toItem(first), items: [] };
}

export function toggleGarment(
	current: Outfit | undefined,
	item: FittingItem,
): Outfit {
	if (!current || current.anchor.modelId !== item.modelId) {
		return { anchor: item, items: [item] };
	}
	const items = current.items.filter((entry) => entry.slot !== item.slot);
	const active = current.items.some(
		(entry) => entry.id === item.id && entry.variantId === item.variantId,
	);
	if (!active) items.push(item);
	return { anchor: current.anchor, items };
}
