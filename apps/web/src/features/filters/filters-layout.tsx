import { TooltipProvider } from "@talla-clara/ui/components/tooltip";
import type { ReactNode } from "react";
import { RetryAlert } from "@/components/retry-alert";
import { useProductOptionsQuery } from "./api/use-product-options-query";
import { FilterPanel } from "./components/filter-panel";
import { MobileFilters } from "./components/mobile-filters";
import { SearchToolbar } from "./components/search-toolbar";
import type { FilterControls } from "./types";

interface FiltersLayoutProps extends FilterControls {
	children: ReactNode;
}

export function FiltersLayout({
	filters,
	onChange,
	children,
}: FiltersLayoutProps) {
	const options = useProductOptionsQuery();
	const panel = options.data && (
		<FilterPanel options={options.data} filters={filters} onChange={onChange} />
	);
	return (
		<TooltipProvider>
			<div className="grid grid-cols-1 lg:grid-cols-[clamp(13rem,17vw,18rem)_minmax(0,1fr)] lg:gap-x-[clamp(2rem,3vw,3.5rem)]">
				<aside className="sticky-controls hidden max-h-[calc(100dvh-var(--header-offset))] self-start overflow-y-auto px-1 pb-4 lg:block [scrollbar-width:thin]">
					{options.isPending ? <FilterPanel.Skeleton /> : panel}
				</aside>
				<div className="min-w-0">
					<SearchToolbar
						filters={filters}
						onChange={onChange}
						mobileFilters={
							options.isPending ? (
								<SearchToolbar.Skeleton />
							) : (
								panel && <MobileFilters>{panel}</MobileFilters>
							)
						}
					/>
					{options.isError && (
						<RetryAlert
							message="No se pudieron cargar los filtros."
							onRetry={options.refetch}
						/>
					)}
					{children}
				</div>
			</div>
		</TooltipProvider>
	);
}
