import type { ProductDetail } from "@talla-clara/shared/schemas/products";
import { Button } from "@talla-clara/ui/components/button";
import { cn } from "@talla-clara/ui/lib/utils";
import { ImageOff, Shirt } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/utils/money";
import { ProductInfoSkeleton } from "./product-info.skeleton";
import { VariantPicker } from "./variant-picker";

interface ProductInfoProps {
	product: ProductDetail;
	initialVariantId?: number;
}

export function ProductInfo({ product, initialVariantId }: ProductInfoProps) {
	const { name, category, description, imageUrl, variants } = product;
	const [imageFailed, setImageFailed] = useState(false);
	const [selectedId, setSelectedId] = useState(
		initialVariantId ?? variants[0].id,
	);
	const selected = variants.find(({ id }) => id === selectedId) ?? variants[0];
	const { priceCents, currency, stock } = selected;
	const inStock = stock > 0;
	return (
		<>
			<div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-muted">
				{imageUrl && !imageFailed ? (
					<img
						onError={() => setImageFailed(true)}
						className="size-full object-contain"
						src={imageUrl}
						alt={name}
					/>
				) : (
					<ImageOff
						aria-label="Imagen no disponible"
						className="size-10 text-muted-foreground"
					/>
				)}
			</div>
			<section className="min-w-0 md:pt-5 lg:pt-9">
				<p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
					{category.name}
				</p>
				<h1 className="mt-3 text-3xl font-bold tracking-tight lg:text-5xl">
					{name}
				</h1>
				<p
					aria-live="polite"
					className="mt-4 text-2xl font-bold tracking-tight tabular-nums lg:text-3xl"
				>
					{formatPrice(priceCents, currency)}
				</p>
				{description && description !== name && (
					<p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
						{description}
					</p>
				)}
				<VariantPicker
					variants={variants}
					selected={selected}
					onSelect={setSelectedId}
				/>
				<p
					role="status"
					className="flex items-center gap-2 text-sm font-medium"
				>
					<span
						aria-hidden
						className={cn(
							"size-2 rounded-full",
							inStock ? "bg-green-700" : "bg-muted-foreground",
						)}
					/>
					{inStock
						? `Disponible · ${stock} ${stock === 1 ? "unidad" : "unidades"}`
						: "Agotado"}
				</p>
				<Button
					disabled
					className="mt-6 h-13 w-full bg-brand text-base text-foreground disabled:opacity-70"
				>
					<Shirt />
					Ver en maniquí
				</Button>
			</section>
		</>
	);
}
ProductInfo.Skeleton = ProductInfoSkeleton;
