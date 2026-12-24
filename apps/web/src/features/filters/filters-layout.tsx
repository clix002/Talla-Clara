import { TooltipProvider } from "@talla-clara/ui/components/tooltip";
import type { ReactNode } from "react";
import { RetryAlert } from "@/components/retry-alert";
import { useProductOptionsQuery } from "@/features/filters/api/use-product-options-query";
import { FilterMenu } from "@/features/filters/components/filter-menu";
import { FilterPanel } from "@/features/filters/components/filter-panel";
import { SearchToolbar } from "@/features/filters/components/search-toolbar";

interface FiltersLayoutProps {
	children: ReactNode;
	compact?: boolean;
}

export function FiltersLayout({
	children,
	compact = false,
}: FiltersLayoutProps) {
	const options = useProductOptionsQuery();
	const panel = options.data && (
		<FilterPanel compact={compact} options={options.data} />
	);
	return (
		<TooltipProvider>
			<div
				className={
					compact
						? undefined
						: "grid grid-cols-1 lg:grid-cols-[clamp(13rem,17vw,18rem)_minmax(0,1fr)] lg:gap-x-[clamp(2rem,3vw,3.5rem)]"
				}
			>
				{!compact && (
					<aside className="sticky-controls hidden max-h-[calc(100dvh-var(--header-offset))] self-start overflow-y-auto px-1 pb-4 lg:block [scrollbar-width:thin]">
						{options.isPending ? <FilterPanel.Skeleton /> : panel}
					</aside>
				)}
				<div className="min-w-0">
					<SearchToolbar
						compact={compact}
						filterTrigger={
							options.isPending ? (
								<SearchToolbar.Skeleton />
							) : (
								panel && <FilterMenu compact={compact}>{panel}</FilterMenu>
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
