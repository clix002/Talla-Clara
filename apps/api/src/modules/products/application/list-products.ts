import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";
import { toProductList } from "@/modules/products/application/product-mapper";
import {
	type ProductPage,
	paginateProducts,
} from "@/modules/products/infrastructure/repository";

export async function getProductList(
	params: ProductPage,
): Promise<ProductList> {
	return toProductList(await paginateProducts(params));
}
