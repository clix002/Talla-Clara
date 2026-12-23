import type { User } from "@/features/auth/client";
import type { Product } from "@/features/products/types";

export interface ChangeFavorite {
	productId: Product["id"];
	userId: User["id"];
	save: boolean;
}
