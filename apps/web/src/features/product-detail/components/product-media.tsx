import type {
	ProductDetail,
	ProductVariant,
} from "@talla-clara/shared/schemas/product-detail.schema";
import { Button } from "@talla-clara/ui/components/button";
import { cn } from "@talla-clara/ui/lib/utils";
import {
	ImageOff,
	Maximize,
	Minimize,
	PersonStanding,
	Shirt,
} from "lucide-react";
import { useRef, useState } from "react";
import { GarmentPhoto } from "@/features/product-detail/components/garment-photo";
import { ModelPreview } from "@/features/product-viewer";

const views = [
	{ label: "Prenda", Icon: Shirt, model: false },
	{ label: "En modelo", Icon: PersonStanding, model: true },
];

export interface MediaProps {
	product: ProductDetail;
	variant: ProductVariant;
}
export function ProductMedia({ product, variant }: MediaProps) {
	const [onModel, setOnModel] = useState(false);
	const [photoLoaded, setPhotoLoaded] = useState(false);
	const [failedUrl, setFailedUrl] = useState<string>();
	const container = useRef<HTMLElement>(null);

	const imageUrl = product.images[variant.color.id] ?? product.imageUrl;
	const prepareModel = onModel || !imageUrl || photoLoaded;
	function toggleFullscreen() {
		if (document.fullscreenElement) return document.exitFullscreen();
		return container.current?.requestFullscreen();
	}
	return (
		<section
			aria-label="Vista del producto"
			ref={container}
			className="group/media relative isolate aspect-[7/8] w-full overflow-hidden rounded-2xl bg-[#f3f3f3] md:aspect-[6/7] md:max-h-[calc(100dvh-10rem)] md:min-h-[30rem] fullscreen:max-h-none fullscreen:rounded-none"
		>
			<fieldset className="absolute left-3 top-3 z-10 grid grid-cols-2 rounded-full bg-white/95 p-1 shadow-sm ring-1 ring-black/5 backdrop-blur-sm lg:left-5 lg:top-5">
				<legend className="sr-only">Vista del producto</legend>
				<span
					aria-hidden
					className={cn(
						"absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-primary shadow-sm motion-safe:transition-transform motion-safe:duration-200",
						onModel && "translate-x-full",
					)}
				/>
				{views.map(({ label, Icon, model }) => (
					<Button
						key={label}
						variant="ghost"
						className="relative h-9 gap-1.5 rounded-full px-2 text-xs font-semibold aria-pressed:text-primary-foreground aria-pressed:hover:bg-transparent aria-pressed:hover:text-primary-foreground sm:h-10 sm:gap-2 sm:px-5 sm:text-sm"
						aria-pressed={onModel === model}
						onClick={() => setOnModel(model)}
					>
						<Icon aria-hidden />
						{label}
					</Button>
				))}
			</fieldset>
			{document.fullscreenEnabled && (
				<Button
					variant="secondary"
					size="icon-lg"
					aria-label="Alternar pantalla completa"
					className="absolute top-4 right-3 z-10 rounded-full bg-white shadow-sm ring-1 ring-black/5 sm:top-[1.125rem] lg:top-[1.625rem] lg:right-5"
					onClick={toggleFullscreen}
				>
					<Maximize className="group-[:fullscreen]/media:hidden" />
					<Minimize className="hidden group-[:fullscreen]/media:block" />
				</Button>
			)}
			{prepareModel && (
				<div hidden={!onModel} className="size-full">
					<ModelPreview
						active={onModel}
						product={product}
						garments={[
							{
								modelId: product.modelId,
								slot: product.slot,
								color: variant.color,
							},
						]}
					/>
				</div>
			)}
			<div
				hidden={onModel}
				className="absolute inset-x-0 top-[4.75rem] bottom-14 grid place-items-center [container-type:size] [&[hidden]]:hidden"
			>
				{imageUrl && failedUrl !== imageUrl ? (
					<GarmentPhoto
						product={product}
						variant={variant}
						imageUrl={imageUrl}
						onReady={() => setPhotoLoaded(true)}
						onError={() => {
							setFailedUrl(imageUrl);
							setPhotoLoaded(true);
						}}
					/>
				) : (
					<ImageOff
						aria-label="Imagen no disponible"
						className="size-10 text-muted-foreground"
					/>
				)}
			</div>
		</section>
	);
}
