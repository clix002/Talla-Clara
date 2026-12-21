import {
	Card,
	CardDescription,
	CardTitle,
} from "@talla-clara/ui/components/card";
import { ImageOff } from "lucide-react";
import { formatPrice } from "@/utils/money";
import type { Product } from "../types";

export function ProductCard({ product }: { product: Product }) {
	const { name, imageUrl, colors, priceCents, currency } = product;
	const colorNames = colors.map(({ name }) => name).join(", ");
	const price = formatPrice(priceCents, currency);
	return (
		<Card className="gap-0 rounded-none py-0 ring-0">
			<div className="grid aspect-square place-items-center overflow-hidden rounded-xl bg-muted">
				{imageUrl ? (
					<img alt="" src={imageUrl} className="size-full object-cover" />
				) : (
					<ImageOff />
				)}
			</div>
			<div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
				<CardTitle className="text-sm font-semibold leading-snug tracking-[-.015em] md:text-[17px]">
					{name}
				</CardTitle>
				<span className="whitespace-nowrap text-sm font-semibold md:text-base">
					{price}
				</span>
			</div>
			<CardDescription className="mt-1 text-xs md:text-sm">
				{colorNames}
			</CardDescription>
		</Card>
	);
}
