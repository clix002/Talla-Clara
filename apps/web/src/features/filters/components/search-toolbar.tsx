import { Input } from "@talla-clara/ui/components/input";
import { cn } from "@talla-clara/ui/lib/utils";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import { SearchToolbarSkeleton } from "@/features/filters/components/search-toolbar.skeleton";
import { useFilters } from "@/features/filters/filters-provider";

interface ToolbarProps {
	filterTrigger: ReactNode;
	compact: boolean;
}

export function SearchToolbar({ filterTrigger, compact }: ToolbarProps) {
	const { filters, updateFilters } = useFilters();
	return (
		<div
			className={cn(
				"sticky-controls z-20 flex items-center gap-3 bg-background pb-5 md:pb-6",
				compact &&
					"top-[calc(var(--header-offset)+var(--stage-height,0px))] pt-2 pb-3 md:pt-4 md:pb-5",
			)}
		>
			<div className="relative min-w-0 flex-1">
				<Search
					aria-hidden
					className="absolute left-4 top-1/2 size-6 -translate-y-1/2"
					strokeWidth={1.8}
				/>
				<Input
					aria-label="Buscar productos"
					type="search"
					value={filters.search ?? ""}
					onChange={(event) =>
						updateFilters({ search: event.target.value || undefined }, true)
					}
					placeholder="Buscar productos"
					className="h-12 rounded-lg border-transparent bg-muted pl-14 md:h-[50px] md:text-base"
				/>
			</div>
			<div className={cn(!compact && "lg:hidden")}>{filterTrigger}</div>
		</div>
	);
}

SearchToolbar.Skeleton = SearchToolbarSkeleton;
