import type { ProductOptions } from "@talla-clara/shared/schemas/product-options.schema";
import { Checkbox } from "@talla-clara/ui/components/checkbox";
import { useId } from "react";
import { useFilters } from "@/features/filters/filters-provider";
import { toggleSelection } from "@/features/filters/utils/toggle-selection";
export function CategoryFilter({
	categories,
}: Pick<ProductOptions, "categories">) {
	const { filters, updateFilters } = useFilters();
	const prefix = useId();
	return (
		<div className="grid gap-4">
			{categories.map(({ id, name }) => (
				<label
					htmlFor={`${prefix}-${id}`}
					key={id}
					className="flex cursor-pointer items-center gap-3.5 text-[15px]"
				>
					<Checkbox
						id={`${prefix}-${id}`}
						className="size-[18px]"
						aria-label={name}
						checked={filters.categories?.includes(id) ?? false}
						onCheckedChange={() =>
							updateFilters({
								categories: toggleSelection(filters.categories, id),
							})
						}
					/>
					{name}
				</label>
			))}
		</div>
	);
}
