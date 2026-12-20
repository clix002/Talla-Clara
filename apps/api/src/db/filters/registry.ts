import type { RelationsFilter } from "drizzle-orm";
import type { relations } from "@/db/relations";
import { productFilters } from "@/modules/products/infrastructure/filters";

const filterRegistry = {
	products: productFilters,
};

type Schema = typeof relations;
export type FilterModel = keyof typeof filterRegistry;
export type Filters<K extends FilterModel> = Parameters<
	(typeof filterRegistry)[K]
>[0];

const builders: {
	[K in FilterModel]: (input: Filters<K>) => RelationsFilter<Schema[K], Schema>;
} = filterRegistry;

export function buildFilters<K extends FilterModel>(
	model: K,
	filters: Filters<K>,
) {
	return builders[model](filters);
}
