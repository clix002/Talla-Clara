import { Accordion } from "@talla-clara/ui/components/accordion";
import { productFilters } from "../config";
import type { FilterFieldProps } from "../types";
import { FilterPanelSkeleton } from "./filter-panel.skeleton";
import { FilterSection } from "./filter-section";

export function FilterPanel(props: FilterFieldProps) {
	return (
		<section aria-label="Filtros de productos">
			<Accordion
				type="multiple"
				defaultValue={productFilters.map((filter) => filter.key)}
			>
				{productFilters.map(({ key, label, Field }) => (
					<FilterSection key={key} value={key} title={label}>
						<Field {...props} />
					</FilterSection>
				))}
			</Accordion>
		</section>
	);
}

FilterPanel.Skeleton = FilterPanelSkeleton;
