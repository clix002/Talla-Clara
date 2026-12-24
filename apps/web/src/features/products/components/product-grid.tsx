import { Button } from "@talla-clara/ui/components/button";
import { range } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";
import { ProductCard } from "@/features/products/components/product-card";
import type { Product } from "@/features/products/types";

const placeholders = range(12).map((id) => <ProductCard.Skeleton key={id} />);

interface GridProps {
	products: Product[] | undefined;
	onReset: () => void;
}
export function ProductGrid({ products, onReset }: GridProps) {
	if (products && isEmpty(products))
		return (
			<section
				role="status"
				className="flex min-h-72 flex-col items-center justify-center gap-4 text-center"
			>
				<h2 className="text-xl font-semibold">
					No hay productos para esta selección
				</h2>
				<Button variant="outline" onClick={onReset}>
					Ver todos los productos
				</Button>
			</section>
		);
	return (
		<section
			aria-label="Productos"
			className="grid min-w-0 grid-cols-2 content-start gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-5 md:gap-y-9 2xl:grid-cols-4"
		>
			{products?.map((product) => (
				<ProductCard key={product.id} product={product} />
			)) ?? placeholders}
		</section>
	);
}
