import { Card, CardTitle } from "@talla-clara/ui/components/card";
import { Link } from "@tanstack/react-router";
import { ImageOff } from "lucide-react";
import { formatPrice } from "@/utils/money";
import type { Product } from "../types";
import { ProductCardSkeleton } from "./product-card.skeleton";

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
					{imageUrl ? (
						<img alt="" src={imageUrl} className="size-full object-cover" />
					) : (
						<ImageOff />
					)}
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
