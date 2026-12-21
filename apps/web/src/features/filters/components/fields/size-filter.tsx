import { Toggle } from "@talla-clara/ui/components/toggle";
import { getSizeGroups } from "../../model/size-groups";
import type { FilterFieldProps } from "../../types";
import { toggleSelection } from "../../utils/toggle-selection";

export function SizeFilter({ options, filters, onChange }: FilterFieldProps) {
	const groups = getSizeGroups(options, filters);
	return (
		<div className="grid gap-4">
			{groups.map(({ system, title, sizes }) => (
				<div key={system}>
					{title && (
						<p className="mb-2 text-sm text-muted-foreground">{title}</p>
					)}
					<div className="grid grid-cols-5 gap-1.5">
						{sizes.map(({ id, label }) => (
							<Toggle
								key={id}
								variant="outline"
								className="h-10 px-0 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
								pressed={filters.sizes?.includes(id) ?? false}
								onPressedChange={() =>
									onChange({ sizes: toggleSelection(filters.sizes, id) })
								}
							>
								{label}
							</Toggle>
						))}
					</div>
				</div>
			))}
		</div>
	);
}
