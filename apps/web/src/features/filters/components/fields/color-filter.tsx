import { Toggle } from "@talla-clara/ui/components/toggle";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@talla-clara/ui/components/tooltip";
import { Check } from "lucide-react";
import { LIGHT_COLOR_IDS } from "../../constants";
import type { FilterFieldProps } from "../../types";
import { toggleSelection } from "../../utils/toggle-selection";
export function ColorFilter({ options, filters, onChange }: FilterFieldProps) {
	return (
		<div className="grid grid-cols-5 gap-y-4 p-1">
			{options.colors.map(({ id, name, hex }) => (
				<Tooltip key={id}>
					<TooltipTrigger asChild>
						<Toggle
							aria-label={name}
							className="size-8 rounded-full border border-black/10 p-0 data-[state=on]:ring-1 data-[state=on]:ring-foreground data-[state=on]:ring-offset-2"
							style={{ backgroundColor: hex }}
							pressed={filters.colors?.includes(id) ?? false}
							onPressedChange={() =>
								onChange({ colors: toggleSelection(filters.colors, id) })
							}
						>
							{filters.colors?.includes(id) && (
								<Check
									className={
										LIGHT_COLOR_IDS.has(id) ? "text-foreground" : "text-white"
									}
								/>
							)}
						</Toggle>
					</TooltipTrigger>
					<TooltipContent>{name}</TooltipContent>
				</Tooltip>
			))}
		</div>
	);
}
