import type { ProductDetail } from "@talla-clara/shared/schemas/product-detail.schema";
import { Button } from "@talla-clara/ui/components/button";
import { cn } from "@talla-clara/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import { CircleCheck } from "lucide-react";
import { FavoriteButton } from "@/features/favorites/favorite-button";
import { ProductInfoSkeleton } from "@/features/product-detail/components/product-info.skeleton";
import { ProductMedia } from "@/features/product-detail/components/product-media";
import { VariantPicker } from "@/features/product-detail/components/variant-picker";
import { formatPrice } from "@/utils/money";

interface ProductInfoProps {
	product: ProductDetail;
	selectedId?: number;
	onSelect: (id: number) => void;
}

export function ProductInfo({
	product,
	selectedId,
	onSelect,
}: ProductInfoProps) {
	const { name, description, variants } = product;
	const selected = variants.find(({ id }) => id === selectedId) ?? variants[0];
	const { priceCents, currency, stock } = selected;
	const inStock = stock > 0;
	return (
		<>
			<ProductMedia key={product.id} product={product} variant={selected} />
			<section className="min-w-0">
				<div className="flex items-start justify-between gap-3">
					<h1 className="text-3xl font-bold tracking-[-0.04em] lg:text-[clamp(2.25rem,3.3vw,3rem)] lg:leading-tight">
						{name}
					</h1>
					<FavoriteButton
						saved={product.isFavorite}
						id={product.id}
						name={name}
						className="mt-1 size-11 border"
					/>
				</div>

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
					onSelect={onSelect}
				/>
				<p
					role="status"
					className={cn(
						"flex items-center gap-3 rounded-xl p-4 text-sm font-semibold",
						inStock
							? "bg-[#eff8df] text-[#365519]"
							: "bg-muted text-muted-foreground",
					)}
				>
					{inStock && <CircleCheck aria-hidden className="size-5" />}
					{inStock
						? `Disponible · ${stock} ${stock === 1 ? "unidad" : "unidades"}`
						: "Agotado"}
				</p>
				<Button
					asChild
					className="mt-5 h-12 w-full bg-brand text-base font-semibold text-foreground hover:bg-brand/80"
				>
					<Link
						to="/fitting-room"
						search={{}}
						state={{
							fittingItem: {
								variantId: selected.id,
								id: product.id,
								modelId: product.modelId,
								slot: product.slot,
								color: selected.color,
								size: selected.size,
								priceCents,
								currency,
							},
						}}
					>
						Abrir en el probador
					</Link>
				</Button>
			</section>
		</>
	);
}
ProductInfo.Skeleton = ProductInfoSkeleton;
