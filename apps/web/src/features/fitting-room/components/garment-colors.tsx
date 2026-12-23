import type { ProductVariant } from "@talla-clara/shared/schemas/product-detail.schema";
import type { FittingItem } from "@/features/fitting-room/outfit";
import { useProductQuery } from "@/features/product-detail/api/use-product-query";
import { ColorSwatches } from "@/features/products/components/color-swatches";

interface Props {
	item: FittingItem;
	onChange: (item: FittingItem) => void;
}

export function GarmentColors({ item, onChange }: Props) {
	const { data: product } = useProductQuery(item.id);
	if (!product) return null;
	const colors = product.variants.filter(
		({ size }) => size.id === item.size.id,
	);
	if (colors.length < 2) return null;

	function selectColor({ id, color, priceCents, currency }: ProductVariant) {
		if (id === item.variantId) return;
		onChange({ ...item, variantId: id, color, priceCents, currency });
	}

	return (
		<fieldset className="relative min-w-0">
			<legend className="sr-only">Color de {product.name}</legend>
			<ColorSwatches
				compact
				variants={colors}
				selectedColorId={item.color.id}
				onSelect={selectColor}
			/>
		</fieldset>
	);
}
