import type { ProductVariant } from "@talla-clara/shared/schemas/products";
import type { Product } from "@/features/products/types";

export type FittingItem = Pick<Product, "id" | "modelId" | "slot"> &
	Pick<ProductVariant, "color" | "size" | "priceCents" | "currency">;

export interface Outfit {
	anchor: FittingItem;
	items: FittingItem[];
}

export function toItem(product: Product): FittingItem {
	const { id, modelId, slot, colors, sizes, priceCents, currency } = product;
	return {
		id,
		modelId,
		slot,
		color: colors[0],
		size: sizes[0],
		priceCents,
		currency,
	};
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
	if (!current.items.some((entry) => entry.id === item.id)) items.push(item);
	return { anchor: current.anchor, items };
}
