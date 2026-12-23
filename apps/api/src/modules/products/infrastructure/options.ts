import type { ProductOptionsQuery } from "@talla-clara/shared/schemas/product-options.schema";
import { sizeGroups } from "@talla-clara/shared/size-config";
import { countDistinct, eq, inArray, max, or } from "drizzle-orm";
import { readTransaction } from "@/db/read-transaction";
import { categories } from "@/db/schemas/categories";
import { colors } from "@/db/schemas/colors";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";
import { variants } from "@/db/schemas/variants";
import { getSizeGroups } from "@/modules/products/application/size-groups";

export function getProductOptions({
	categories: categoryIds,
	sizes: selectedSizes,
}: ProductOptionsQuery = {}) {
	return readTransaction(async (tx) => {
		const groups = await tx
			.select({
				id: categories.id,
				name: categories.name,
				count: countDistinct(products.id),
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
			.innerJoin(products, eq(variants.productId, products.id))
			.where(
				or(
					categoryIds
						? inArray(products.categoryId, categoryIds)
						: eq(sizes.system, sizeGroups.clothing.system),
					selectedSizes && inArray(sizes.id, selectedSizes),
				),
			);
		const [price] = await tx
			.select({ max: max(variants.priceCents) })
			.from(variants);
		return {
			categories: groups,
			colors: availableColors,
			sizeGroups: getSizeGroups(availableSizes),
			maxPriceCents: price.max ?? 0,
		};
	});
}
