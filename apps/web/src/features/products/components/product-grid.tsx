import { Button } from "@talla-clara/ui/components/button";
import { isEmpty } from "es-toolkit/compat";
import type { Product } from "../types";
import { ProductCard } from "./product-card";

interface GridProps {
	products: Product[];
	onReset: () => void;
}
export function ProductGrid({ products, onReset }: GridProps) {
	if (isEmpty(products))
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
			className="grid min-w-0 grid-cols-2 content-start gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-5"
		>
			{products.map((product) => (
				<ProductCard key={product.id} product={product} />
			))}
		</section>
	);
}
