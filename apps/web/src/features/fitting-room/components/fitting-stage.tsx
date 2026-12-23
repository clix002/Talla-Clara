import { Button } from "@talla-clara/ui/components/button";

import { Maximize, Minimize } from "lucide-react";
import { useRef } from "react";
import { RetryAlert } from "@/components/retry-alert";
import type { Outfit } from "@/features/fitting-room/outfit";
import { useProductQuery } from "@/features/product-detail/api/use-product-query";
import { ModelLoader, ModelPreview } from "@/features/product-viewer";

export function FittingStage({ outfit }: { outfit: Outfit }) {
	const {
		data: product,
		isPending,
		refetch,
	} = useProductQuery(outfit.anchor.id);
	const stage = useRef<HTMLElement>(null);
	if (isPending) return <ModelLoader />;
	if (!product || product.modelId !== outfit.anchor.modelId)
		return (
			<RetryAlert message="No se pudo cargar el maniquí." onRetry={refetch} />
		);
	return (
		<section
			ref={stage}
			aria-label="Maniquí del probador"
			className="group/stage relative isolate size-full overflow-hidden rounded-2xl bg-muted fullscreen:rounded-none"
		>
			<ModelPreview product={product} fullBody garments={outfit.items} />
			{document.fullscreenEnabled && (
				<Button
					size="icon-lg"
					variant="secondary"
					aria-label="Alternar pantalla completa"
					className="absolute right-3 top-3 rounded-full bg-white shadow-sm lg:right-5 lg:top-5"
					onClick={() =>
						document.fullscreenElement
							? document.exitFullscreen()
							: stage.current?.requestFullscreen()
					}
				>
					<Maximize className="group-[:fullscreen]/stage:hidden" />
					<Minimize className="hidden group-[:fullscreen]/stage:block" />
				</Button>
			)}
		</section>
	);
}
