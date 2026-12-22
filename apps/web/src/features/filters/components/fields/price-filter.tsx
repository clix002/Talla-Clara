import { Slider } from "@talla-clara/ui/components/slider";
import { isUndefined } from "es-toolkit";
import { formatPrice, fromCents, toCents } from "@/utils/money";
import type { FilterFieldProps } from "../../types";
export function PriceFilter({ options, filters, onChange }: FilterFieldProps) {
	const { minPriceCents, maxPriceCents } = filters;
	const upperBound = Math.max(
		options.maxPriceCents,
		minPriceCents ?? 0,
		maxPriceCents ?? 0,
	);
	const maxPrice = Math.max(1, Math.ceil(fromCents(upperBound)));
	const price = [
		fromCents(minPriceCents ?? 0),
		isUndefined(maxPriceCents) ? maxPrice : fromCents(maxPriceCents),
	];
	return (
		<>
			<Slider
				thumbLabels={["Precio mínimo", "Precio máximo"]}
				min={0}
				max={maxPrice}
				value={price}
				onValueChange={([min, max]) =>
					onChange(
						{
							minPriceCents: min === 0 ? undefined : toCents(min),
							maxPriceCents: max === maxPrice ? undefined : toCents(max),
						},
						true,
					)
				}
				className="my-2 **:data-[slot=slider-thumb]:size-[18px] **:data-[slot=slider-thumb]:border-primary **:data-[slot=slider-thumb]:bg-primary **:data-[slot=slider-track]:h-[3px]"
			/>
			<div className="mt-4 flex justify-between">
				<span>{formatPrice(minPriceCents ?? 0)}</span>
				<span>{formatPrice(maxPriceCents ?? toCents(maxPrice))}</span>
			</div>
		</>
	);
}
