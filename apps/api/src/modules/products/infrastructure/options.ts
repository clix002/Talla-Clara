import { countDistinct, eq, max, sql } from "drizzle-orm";
import { readTransaction } from "@/db/read-transaction";
import { categories } from "@/db/schemas/categories";
import { colors } from "@/db/schemas/colors";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";

export function getProductOptions() {
	return readTransaction(async (tx) => {
		const groups = await tx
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
			.orderBy(categories.name);
		const availableColors = await tx
			.selectDistinct({ id: colors.id, name: colors.name, hex: colors.hex })
			.from(colors)
			.innerJoin(variants, eq(variants.colorId, colors.id))
			.orderBy(colors.name);
		const availableSizes = await tx
			.selectDistinct({
				id: sizes.id,
				label: sizes.label,
				system: sizes.system,
			})
			.from(sizes)
			.innerJoin(variants, eq(variants.sizeId, sizes.id))
			.orderBy(sizes.label);
		const [price] = await tx
			.select({ max: max(variants.priceCents) })
			.from(variants);
		return {
			categories: groups,
			colors: availableColors,
			sizes: availableSizes,
			maxPriceCents: price.max ?? 0,
		};
	});
}
