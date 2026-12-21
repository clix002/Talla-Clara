import { Checkbox } from "@talla-clara/ui/components/checkbox";
import { useId } from "react";
import type { FilterFieldProps } from "../../types";
import { toggleSelection } from "../../utils/toggle-selection";
export function CategoryFilter({
	options,
	filters,
	onChange,
}: FilterFieldProps) {
	const prefix = useId();
	return (
		<div className="grid gap-4">
			{options.categories.map(({ id, name }) => (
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
							onChange({ categories: toggleSelection(filters.categories, id) })
						}
					/>
					{name}
				</label>
			))}
		</div>
	);
}
