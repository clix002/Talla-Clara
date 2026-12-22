import type { ProductDetail } from "@talla-clara/shared/schemas/products";
import { Button } from "@talla-clara/ui/components/button";
import { sortBy, uniqBy } from "es-toolkit";
import { sizeGroups } from "@/lib/size-config";

type Variant = ProductDetail["variants"][number];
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
				<div className="flex flex-wrap gap-3">
					{colors.map((variant) => (
						<Button
							key={variant.color.id}
							variant="outline"
							size="icon"
							aria-label={variant.color.name}
							aria-pressed={variant.color.id === selected.color.id}
							onClick={() => selectColor(variant)}
							className="size-10 rounded-full p-1 aria-pressed:border-foreground aria-pressed:ring-1 aria-pressed:ring-foreground"
						>
							<span
								className="size-full rounded-full border border-black/10"
								style={{ backgroundColor: variant.color.hex }}
							/>
						</Button>
					))}
				</div>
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
