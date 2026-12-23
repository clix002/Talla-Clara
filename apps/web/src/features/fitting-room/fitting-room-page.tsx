import { useLocation } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { FiltersLayout, useFilters } from "@/features/filters";
import { FittingStage } from "@/features/fitting-room/components/fitting-stage";
import { GarmentList } from "@/features/fitting-room/components/garment-list";
import { initialOutfit, toggleGarment } from "@/features/fitting-room/outfit";
import { ModelLoader } from "@/features/product-viewer";
import { useProductsQuery } from "@/features/products/api/use-products-query";

export function FittingRoomPage() {
	const { filters, resetFilters } = useFilters();
	const selected = useLocation({
		select: (location) => location.state.fittingItem,
	});
	const results = useProductsQuery(filters);
	const [outfit, setOutfit] = useState(() => initialOutfit([], selected));
	if (!outfit && results.data?.length) setOutfit(initialOutfit(results.data));
	const items = outfit?.items ?? [];
	return (
		<>
			<SiteHeader />
			<main className="page-width mx-auto max-w-[1550px] pb-14">
				<div className="[--stage-height:44dvh] md:[--stage-height:0px] grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,0.88fr)_minmax(0,1fr)] md:gap-[4vw]">
					<div className="sticky-controls z-10 min-w-0 h-(--stage-height) bg-background pb-2 md:h-[calc(100dvh-var(--header-offset))] md:pb-6">
						{outfit && <FittingStage outfit={outfit} />}
						{!outfit && results.isPending && <ModelLoader />}
						{!outfit && !results.isPending && (
							<div className="grid size-full place-items-center rounded-2xl bg-muted text-muted-foreground">
								Elige una prenda para empezar
							</div>
						)}
					</div>
					<section
						aria-label="Prendas del probador"
						className="min-w-0 md:pt-8"
					>
						<div className="flex items-center justify-between gap-3">
							<h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
								Probador
							</h1>
							<p role="status" className="text-sm text-muted-foreground">
								{items.length} {items.length === 1 ? "producto" : "productos"}{" "}
								en uso
							</p>
						</div>
						<FiltersLayout compact>
							<GarmentList
								results={results}
								items={items}
								onToggle={(item) =>
									setOutfit((current) => toggleGarment(current, item))
								}
								onReset={resetFilters}
							/>
						</FiltersLayout>
					</section>
				</div>
			</main>
		</>
	);
}
