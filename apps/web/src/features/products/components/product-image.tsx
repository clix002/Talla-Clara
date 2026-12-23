import { cn } from "@talla-clara/ui/lib/utils";
import { ImageOff } from "lucide-react";
import type { Product } from "@/features/products/types";

export function ProductImage({
	imageUrl,
	className,
}: Pick<Product, "imageUrl"> & { className?: string }) {
	if (!imageUrl) return <ImageOff aria-hidden />;
	return (
		<img
			alt=""
			src={imageUrl}
			className={cn("size-full object-cover", className)}
		/>
	);
}
