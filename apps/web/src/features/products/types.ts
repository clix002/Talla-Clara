import type { ProductList } from "@talla-clara/shared/schemas/product-list.schema";

export type Product = ProductList["docs"][number];
