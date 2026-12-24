import { Button } from "@talla-clara/ui/components/button";
import { cn } from "@talla-clara/ui/lib/utils";
import { Heart } from "lucide-react";
import type { ComponentProps } from "react";
import { useFavorite } from "@/features/favorites/use-favorite";
import type { Product } from "@/features/products/types";

interface FavoriteButtonProps extends Pick<Product, "id" | "name"> {
	className?: ComponentProps<typeof Button>["className"];
	saved: boolean;
}

export function FavoriteButton({
	id,
	name,
	className,
	saved,
}: FavoriteButtonProps) {
	const { isFavorite, disabled, toggleFavorite } = useFavorite({
		productId: id,
		saved,
	});

	return (
		<Button
			type="button"
			variant="ghost"
			size="icon"
			className={cn(
				"size-9 shrink-0 rounded-full bg-background hover:bg-background hover:shadow-sm",
				className,
			)}
			aria-label={`${isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"} ${name}`}
			aria-pressed={isFavorite}
			disabled={disabled}
			onClick={toggleFavorite}
		>
			<Heart
				aria-hidden
				className={cn("size-5", isFavorite && "fill-current")}
			/>
		</Button>
	);
}
