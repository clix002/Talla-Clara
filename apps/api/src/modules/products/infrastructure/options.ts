import { countDistinct, eq, max, sql } from "drizzle-orm";
import { allKeyed } from "es-toolkit";
import { db } from "@/db";
import { categories } from "@/db/schemas/categories";
import { colors } from "@/db/schemas/colors";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";

async function getMaxPriceCents() {
	const [price] = await db
		.select({ max: max(variants.priceCents) })
		.from(variants);
	return price.max ?? 0;
}

export function getProductOptions() {
	return allKeyed({
		categories: db
			.select({
				id: categories.id,
				name: categories.name,
				count: countDistinct(products.id),
				footwear: sql<boolean>`bool_and(${products.slot} = 'footwear')`,
			})
			.from(categories)
			.innerJoin(products, eq(categories.id, products.categoryId))
			.innerJoin(variants, eq(variants.productId, products.id))
			.groupBy(categories.id)
			.orderBy(categories.name),
		colors: db
			.selectDistinct({ id: colors.id, name: colors.name, hex: colors.hex })
			.from(colors)
			.innerJoin(variants, eq(variants.colorId, colors.id))
			.orderBy(colors.name),
		sizes: db
			.selectDistinct({
				id: sizes.id,
				label: sizes.label,
				system: sizes.system,
			})
			.from(sizes)
			.innerJoin(variants, eq(variants.sizeId, sizes.id))
			.orderBy(sizes.label),
		maxPriceCents: getMaxPriceCents(),
	});
}
