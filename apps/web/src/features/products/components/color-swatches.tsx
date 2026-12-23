import type { ProductVariant } from "@talla-clara/shared/schemas/product-detail.schema";
import { Button } from "@talla-clara/ui/components/button";
import { cn } from "@talla-clara/ui/lib/utils";

interface Props {
	variants: ProductVariant[];
	selectedColorId: string;
	onSelect: (variant: ProductVariant) => void;
	compact?: boolean;
}

export function ColorSwatches({
	variants,
	selectedColorId,
	onSelect,
	compact,
}: Props) {
	return (
		<div className={cn("flex flex-wrap gap-3", compact && "gap-1")}>
			{variants.map((variant) => (
				<Button
					key={variant.color.id}
					variant="outline"
					size="icon"
					aria-label={variant.color.name}
					aria-pressed={variant.color.id === selectedColorId}
					onClick={() => onSelect(variant)}
					title={variant.color.name}
					className={cn(
						"size-10 rounded-full p-1 aria-pressed:border-foreground aria-pressed:ring-1 aria-pressed:ring-foreground",
						compact && "size-7",
					)}
				>
					<span
						className="size-full rounded-full border border-black/10"
						style={{ backgroundColor: variant.color.hex }}
					/>
				</Button>
			))}
		</div>
	);
}
