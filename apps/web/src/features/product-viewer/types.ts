import type {
	ProductDetail,
	ProductVariant,
} from "@talla-clara/shared/schemas/product-detail.schema";

export type Garment = Pick<ProductDetail, "modelId" | "slot"> &
	Pick<ProductVariant, "color">;
export interface ProductViewerProps {
	product: ProductDetail;
	garments: readonly Garment[];
	fullBody?: boolean;
	active?: boolean;
}
