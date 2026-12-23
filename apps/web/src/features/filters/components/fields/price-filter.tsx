import type { ProductFilters } from "@talla-clara/shared/schemas/product-filters.schema";
import type { ProductOptions } from "@talla-clara/shared/schemas/product-options.schema";
import { Slider } from "@talla-clara/ui/components/slider";
import { isUndefined } from "es-toolkit";
import { useFilters } from "@/features/filters/filters-provider";
import { formatPrice, fromCents, toCents } from "@/utils/money";

export function getPriceSummary({
	minPriceCents,
	maxPriceCents,
}: ProductFilters) {
	if (!isUndefined(minPriceCents) && !isUndefined(maxPriceCents)) {
		return `${formatPrice(minPriceCents)} – ${formatPrice(maxPriceCents)}`;
	}
	if (!isUndefined(maxPriceCents)) return `Hasta ${formatPrice(maxPriceCents)}`;
	if (!isUndefined(minPriceCents)) return `Desde ${formatPrice(minPriceCents)}`;
}
export function PriceFilter({
	maxPriceCents: catalogMax,
}: Pick<ProductOptions, "maxPriceCents">) {
	const { filters, updateFilters } = useFilters();
	const { minPriceCents, maxPriceCents } = filters;
	const upperBound = Math.max(
		catalogMax,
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
					updateFilters(
						{
							minPriceCents: min === 0 ? undefined : toCents(min),
							maxPriceCents: max === maxPrice ? undefined : toCents(max),
						},
						true,
					)
				}
				className="my-2 **:data-[slot=slider-thumb]:size-[18px] **:data-[slot=slider-thumb]:border-primary **:data-[slot=slider-thumb]:bg-primary **:data-[slot=slider-track]:h-[3px]"
			/>
			<div className="mt-4 flex justify-between text-muted-foreground tabular-nums">
				<span>{formatPrice(0)}</span>
				<span>{formatPrice(toCents(maxPrice))}</span>
			</div>
		</>
	);
}
