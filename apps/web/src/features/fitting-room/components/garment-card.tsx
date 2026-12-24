import { Badge } from "@talla-clara/ui/components/badge";
import { Button } from "@talla-clara/ui/components/button";
import {
	Card,
	CardDescription,
	CardTitle,
} from "@talla-clara/ui/components/card";
import { Check, Minus, Plus } from "lucide-react";
import { GarmentColors } from "@/features/fitting-room/components/garment-colors";
import type { FittingItem } from "@/features/fitting-room/outfit";
import { ProductImage } from "@/features/products/components/product-image";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/utils/money";

interface Props {
	product: Product;
	item: FittingItem;
	active: boolean;
	onToggle: (item: FittingItem) => void;
}

export function GarmentCard({ product, item, active, onToggle }: Props) {
	const Icon = active ? Minus : Plus;
	return (
		<Card className="relative min-w-0 gap-2 overflow-visible rounded-none py-0 ring-0">
			<div className="relative grid aspect-square place-items-center overflow-hidden rounded-2xl bg-muted">
				<ProductImage
					imageUrl={product.images[item.color.id] ?? product.imageUrl}
					className="motion-safe:transition-transform motion-safe:group-hover/card:scale-[1.025]"
				/>
				{active && (
					<Badge className="absolute left-2 top-2 h-auto gap-1 rounded-md bg-brand px-2 py-1 font-semibold text-foreground sm:left-3 sm:top-3 sm:text-sm">
						<Check className="size-4" />
						En uso
					</Badge>
				)}
			</div>
			<CardTitle className="flex flex-wrap justify-between gap-x-2 text-sm font-semibold sm:text-base">
				<span>{product.name}</span>
				<span className="whitespace-nowrap">
					{formatPrice(item.priceCents, item.currency)}
				</span>
			</CardTitle>
			<CardDescription className="-mt-1 text-xs sm:text-sm">
				{item.color.name} · Talla {item.size.label}
			</CardDescription>
			<Button
				type="button"
				variant="ghost"
				aria-pressed={active}
				onClick={() => onToggle(item)}
				aria-label={`${active ? "Quitar" : "Probar"} ${product.name}, ${item.color.name}, talla ${item.size.label}`}
				className="absolute inset-0 size-full items-start justify-end rounded-2xl p-2 hover:bg-transparent sm:p-3"
			>
				<Icon className="size-8 rounded-full bg-white p-1.5 shadow-xs sm:size-9 sm:p-2" />
			</Button>
			{active && <GarmentColors item={item} onChange={onToggle} />}
		</Card>
	);
}
