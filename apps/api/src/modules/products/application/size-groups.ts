import type { ProductSize } from "@talla-clara/shared/schemas/product.schema";
import { sizeGroups } from "@talla-clara/shared/size-config";
import { groupBy, sortBy } from "es-toolkit";

export function getSizeGroups(sizes: ProductSize[]) {
	const bySystem = groupBy(sizes, (size) => size.system);
	return Object.values(sizeGroups).flatMap(({ system, title, order }) => {
		const available = bySystem[system];
		if (!available) return [];
		return [{ system, title, sizes: sortBy(available, [order]) }];
	});
}
