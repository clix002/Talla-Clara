import { Switch } from "@talla-clara/ui/components/switch";
import { useState } from "react";
import type { MediaProps } from "@/features/product-detail/components/product-media";
import { photoGuides } from "@/features/product-detail/measurements/guides";
import { MeasurementOverlay } from "@/features/product-detail/measurements/measurement-overlay";

interface PhotoProps extends MediaProps {
	imageUrl: string;
	onReady: () => void;
	onError: () => void;
}
export function GarmentPhoto({
	product,
	variant,
	imageUrl,
	onReady,
	onError,
}: PhotoProps) {
	const [showMeasurements, setShowMeasurements] = useState(true);
	const [loadedUrl, setLoadedUrl] = useState<string>();
	const guides = photoGuides[product.id];
	const measurements = product.measurements.find(
		({ sizeId }) => sizeId === variant.size.id,
	);
	const available = guides && measurements && loadedUrl === imageUrl;
	return (
		<>
			<div className="relative aspect-square w-[min(94cqw,98cqh)] @container">
				<img
					className="size-full object-contain"
					src={imageUrl}
					key={imageUrl}
					alt={product.name}
					fetchPriority="high"
					onLoad={() => {
						setLoadedUrl(imageUrl);
						onReady();
					}}
					onError={onError}
				/>
				{available && showMeasurements && (
					<MeasurementOverlay
						guides={guides}
						centimeters={measurements.centimeters}
					/>
				)}
			</div>
			{available && (
				<div className="absolute inset-x-3 top-full flex h-14 items-center justify-between gap-1 text-[11px] sm:inset-x-5 sm:text-xs">
					<label
						htmlFor="show-measurements"
						className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 font-medium"
					>
						{showMeasurements ? "Ocultar medidas" : "Mostrar medidas"}
						<Switch
							id="show-measurements"
							aria-label="Mostrar medidas"
							checked={showMeasurements}
							onCheckedChange={setShowMeasurements}
							className="data-checked:*:bg-brand"
						/>
					</label>
					{showMeasurements && (
						<span
							aria-live="polite"
							className="text-right text-muted-foreground"
						>
							Talla {variant.size.label} ·{" "}
							{measurements.isExample
								? "Medidas de ejemplo"
								: "Medidas de la prenda"}
						</span>
					)}
				</div>
			)}
		</>
	);
}
