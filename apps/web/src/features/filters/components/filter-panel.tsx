import type { ProductOptions } from "@talla-clara/shared/schemas/products";
import { Accordion } from "@talla-clara/ui/components/accordion";
import { FilterPanelSkeleton } from "@/features/filters/components/filter-panel.skeleton";
import { FilterSection } from "@/features/filters/components/filter-section";
import { getProductFilters } from "@/features/filters/config";
import { useFilters } from "@/features/filters/filters-provider";

export function FilterPanel({
	compact,
	options,
}: {
	compact: boolean;
	options: ProductOptions;
}) {
	const { hasFilters, clearFilters } = useFilters();
	const productFilters = getProductFilters(options);
	return (
		<section aria-label="Filtros de productos">
			<Accordion
				type="multiple"
				defaultValue={
					compact ? ["categories"] : productFilters.map((filter) => filter.key)
				}
			>
				{productFilters.map(({ key, label, field }) => (
					<FilterSection
						key={key}
						value={key}
						title={label}
						onClear={
							compact && key === "categories" && hasFilters
								? clearFilters
								: undefined
						}
					>
						{field}
					</FilterSection>
				))}
			</Accordion>
		</section>
	);
}

FilterPanel.Skeleton = FilterPanelSkeleton;
