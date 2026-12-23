import { Card, CardTitle } from "@talla-clara/ui/components/card";
import { Link } from "@tanstack/react-router";
import { FavoriteButton } from "@/features/favorites/favorite-button";
import { ProductCardSkeleton } from "@/features/products/components/product-card.skeleton";
import { ProductImage } from "@/features/products/components/product-image";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/utils/money";

export function ProductCard({ product }: { product: Product }) {
	const {
		name,
		imageUrl,
		defaultVariant: { id: variantId, priceCents, currency },
	} = product;
	const price = formatPrice(priceCents, currency);
	return (
		<div className="relative min-w-0">
			<Link
				to="/products/$productId"
				params={{ productId: product.id }}
				state={{ variantId }}
				className="block h-full rounded-xl"
			>
				<Card className="h-full gap-0 rounded-none py-0 ring-0">
					<div className="grid aspect-square place-items-center overflow-hidden rounded-xl bg-muted">
						<ProductImage imageUrl={imageUrl} />
					</div>
					<CardTitle className="mt-3 text-sm font-medium leading-snug tracking-[-.015em] md:text-[17px]">
						{name}
					</CardTitle>
					<span className="mt-auto pt-1.5 text-xl font-bold leading-tight tracking-tight tabular-nums md:text-2xl">
						{price}
					</span>
				</Card>
			</Link>
			<FavoriteButton
				saved={product.isFavorite}
				id={product.id}
				name={name}
				className="absolute right-2 top-2 md:right-3 md:top-3"
			/>
		</div>
	);
}

ProductCard.Skeleton = ProductCardSkeleton;
