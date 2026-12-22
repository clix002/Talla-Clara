import type { ProductDetail } from "@talla-clara/shared/schemas/products";
import { cn } from "@talla-clara/ui/lib/utils";
import { CircleCheck } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/utils/money";
import { ProductInfoSkeleton } from "./product-info.skeleton";
import { ProductMedia } from "./product-media";
import { VariantPicker } from "./variant-picker";

interface ProductInfoProps {
	product: ProductDetail;
	initialVariantId?: number;
}

export function ProductInfo({ product, initialVariantId }: ProductInfoProps) {
	const { name, description, variants } = product;

	const [selectedId, setSelectedId] = useState(
		initialVariantId ?? variants[0].id,
	);
	const selected = variants.find(({ id }) => id === selectedId) ?? variants[0];
	const { priceCents, currency, stock } = selected;
	const inStock = stock > 0;
	return (
		<>
			<ProductMedia product={product} variant={selected} />
			<section className="min-w-0">
				<h1 className="text-3xl font-bold tracking-[-0.04em] lg:text-[clamp(2.25rem,3.3vw,3rem)] lg:leading-tight">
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
			</section>
		</>
	);
}
ProductInfo.Skeleton = ProductInfoSkeleton;
