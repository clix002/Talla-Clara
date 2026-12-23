import type { ProductOptions } from "@talla-clara/shared/schemas/product-options.schema";
import { Accordion } from "@talla-clara/ui/components/accordion";
import { FilterPanelSkeleton } from "@/features/filters/components/filter-panel.skeleton";
import { FilterSection } from "@/features/filters/components/filter-section";
import { compactFilterKey, getProductFilters } from "@/features/filters/config";
import { useFilters } from "@/features/filters/filters-provider";

export function FilterPanel({
	compact,
	options,
}: {
	compact: boolean;
	options: ProductOptions;
}) {
	const { filters, hasFilters, clearFilters } = useFilters();
	const productFilters = getProductFilters(options);
	const keys = productFilters.map(({ key }) => key);
	return (
		<section aria-label="Filtros de productos">
			<Accordion
				type="multiple"
				defaultValue={compact ? [compactFilterKey] : keys}
			>
				{productFilters.map(({ key, label, field, getSummary }) => (
					<FilterSection
						key={key}
						value={key}
						title={label}
						summary={getSummary?.(filters)}
						{...(compact &&
							key === compactFilterKey &&
							hasFilters && { onClear: clearFilters })}
					>
						{field}
					</FilterSection>
				))}
			</Accordion>
		</section>
	);
}

FilterPanel.Skeleton = FilterPanelSkeleton;
