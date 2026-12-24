import type { ProductOptions } from "@talla-clara/shared/schemas/product-options.schema";
import { Toggle } from "@talla-clara/ui/components/toggle";
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@talla-clara/ui/components/tooltip";
import { cn } from "@talla-clara/ui/lib/utils";
import { Check } from "lucide-react";
import { LIGHT_COLOR_IDS } from "@/features/filters/constants";
import { useFilters } from "@/features/filters/filters-provider";
import { toggleSelection } from "@/features/filters/utils/toggle-selection";
export function ColorFilter({ colors }: Pick<ProductOptions, "colors">) {
	const { filters, updateFilters } = useFilters();
	return (
		<div className="grid grid-cols-5 gap-y-4 p-1">
			{colors.map(({ id, name, hex }) => (
				<Tooltip key={id}>
					<TooltipTrigger asChild>
						<Toggle
							aria-label={name}
							className="size-8 rounded-full border border-black/10 p-0 data-[state=on]:ring-1 data-[state=on]:ring-foreground data-[state=on]:ring-offset-2"
							style={{ backgroundColor: hex }}
							pressed={filters.colors?.includes(id) ?? false}
							onPressedChange={() =>
								updateFilters({ colors: toggleSelection(filters.colors, id) })
							}
						>
							{filters.colors?.includes(id) && (
								<Check
									className={cn(
										"text-white",
										LIGHT_COLOR_IDS.has(id) && "text-foreground",
									)}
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
