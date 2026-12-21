import { Input } from "@talla-clara/ui/components/input";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import type { FilterControls } from "../types";
import { SearchToolbarSkeleton } from "./search-toolbar.skeleton";

interface ToolbarProps extends FilterControls {
	mobileFilters: ReactNode;
}

export function SearchToolbar({
	filters,
	onChange,
	mobileFilters,
}: ToolbarProps) {
	return (
		<div className="sticky-controls z-20 flex items-center gap-3 bg-background pb-5 md:pb-6">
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
						onChange({ search: event.target.value || undefined }, true)
					}
					placeholder="Buscar productos"
					className="h-12 rounded-lg border-transparent bg-muted pl-14 md:h-[50px] md:text-base"
				/>
			</div>
			{mobileFilters}
		</div>
	);
}

SearchToolbar.Skeleton = SearchToolbarSkeleton;
