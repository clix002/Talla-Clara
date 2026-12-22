import type {
	ProductDetail,
	ProductVariant,
} from "@talla-clara/shared/schemas/products";

export interface ProductViewerProps {
	product: ProductDetail;
	variant: ProductVariant;
}
