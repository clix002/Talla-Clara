import type { ProductVariant as Variant } from "@talla-clara/shared/schemas/product-detail.schema";
import { sizeGroups } from "@talla-clara/shared/size-config";
import { Button } from "@talla-clara/ui/components/button";
import { sortBy, uniqBy } from "es-toolkit";
import { ColorSwatches } from "@/features/products/components/color-swatches";

interface VariantPickerProps {
	variants: Variant[];
	selected: Variant;
	onSelect: (id: number) => void;
}

export function VariantPicker({
	variants,
	selected,
	onSelect,
}: VariantPickerProps) {
	const colors = uniqBy(variants, ({ color }) => color.id);
	const footwear = selected.size.system === sizeGroups.footwear.system;
	const group = footwear ? sizeGroups.footwear : sizeGroups.clothing;
	const sizes = sortBy(
		variants.filter(({ color }) => color.id === selected.color.id),
		[({ size }) => group.order(size)],
	);

	function selectColor(first: Variant) {
		const match = variants.find(
			({ color, size }) =>
				color.id === first.color.id && size.id === selected.size.id,
		);
		onSelect(match?.id ?? first.id);
	}

	return (
		<div className="my-7 grid gap-7 border-t pt-7">
			<fieldset>
				<legend className="mb-3 font-semibold">
					Color{" "}
					<span className="ml-2 text-sm font-normal text-muted-foreground">
						{selected.color.name}
					</span>
				</legend>
				<ColorSwatches
					variants={colors}
					selectedColorId={selected.color.id}
					onSelect={selectColor}
				/>
			</fieldset>
			<fieldset>
				<legend className="mb-3 font-semibold">
					{footwear ? "Talla (EU)" : "Talla"}
				</legend>
				<div className="grid grid-cols-[repeat(auto-fit,minmax(3.5rem,1fr))] gap-2">
					{sizes.map(({ id, size }) => (
						<Button
							key={id}
							variant={selected.id === id ? "default" : "outline"}
							aria-pressed={selected.id === id}
							className="h-11"
							onClick={() => onSelect(id)}
						>
							{size.label}
						</Button>
					))}
				</div>
			</fieldset>
		</div>
	);
}
