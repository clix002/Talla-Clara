import { Card, CardTitle } from "@talla-clara/ui/components/card";
import { Link } from "@tanstack/react-router";
import { ProductCardSkeleton } from "@/features/products/components/product-card.skeleton";
import { ProductImage } from "@/features/products/components/product-image";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/utils/money";

export function ProductCard({ product }: { product: Product }) {
	const { name, imageUrl, priceCents, currency } = product;
	const price = formatPrice(priceCents, currency);
	return (
		<Link
			to="/products/$productId"
			params={{ productId: product.id }}
			state={{ variantId: product.variantId }}
			className="min-w-0 rounded-xl"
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
	);
}

ProductCard.Skeleton = ProductCardSkeleton;
