import type { ProductFilters } from "@talla-clara/shared/schemas/products";
import { sortBy } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";
import type { SizeOptions } from "@/features/filters/types";
import { type Size, type SizeGroupConfig, sizeGroups } from "@/lib/size-config";

export function getSizeGroups(options: SizeOptions, filters: ProductFilters) {
	const selected = options.categories.filter(({ id }) =>
		filters.categories?.includes(id),
	);
	const sizesBySystem = Object.groupBy(options.sizes, (size) => size.system);
	const clothing = createGroup(sizeGroups.clothing, sizesBySystem);
	const footwear = createGroup(sizeGroups.footwear, sizesBySystem);

	const showClothing =
		isEmpty(selected) || selected.some((category) => !category.footwear);
	const showFootwear = selected.some((category) => category.footwear);

	const groups = [];
	if (showClothing || hasSelectedSize(clothing.sizes, filters)) {
		groups.push(clothing);
	}

	if (showFootwear || hasSelectedSize(footwear.sizes, filters)) {
		groups.push(footwear);
	}

	return groups.filter((group) => !isEmpty(group.sizes));
}

function createGroup(
	{ system, title, order }: SizeGroupConfig,
	sizesBySystem: Partial<Record<string, Size[]>>,
) {
	const sizes = sizesBySystem[system] ?? [];
	return { system, title, sizes: sortBy(sizes, [order]) };
}

function hasSelectedSize(sizes: Size[], filters: ProductFilters) {
	return sizes.some(({ id }) => filters.sizes?.includes(id));
}
