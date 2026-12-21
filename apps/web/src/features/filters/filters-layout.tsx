import { Button } from "@talla-clara/ui/components/button";
import { TooltipProvider } from "@talla-clara/ui/components/tooltip";
import type { ReactNode } from "react";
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
			<div className="grid grid-cols-1 lg:grid-cols-[minmax(200px,19%)_minmax(0,1fr)] lg:gap-x-[3.9%]">
				<aside className="hidden lg:block">{panel}</aside>
				<div className="min-w-0">
					<SearchToolbar
						filters={filters}
						onChange={onChange}
						mobileFilters={panel && <MobileFilters>{panel}</MobileFilters>}
					/>
					{options.isError && (
						<div role="alert" className="mb-4 flex items-center gap-3">
							<p>{options.error.message}</p>
							<Button variant="outline" onClick={() => void options.refetch()}>
								Reintentar
							</Button>
						</div>
					)}
					{children}
				</div>
			</div>
		</TooltipProvider>
	);
}
