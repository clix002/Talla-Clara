import { sql } from "drizzle-orm";
import type { PgAsyncRelationalQueryHKT } from "drizzle-orm/pg-core";
import type { RelationalQueryBuilder } from "drizzle-orm/pg-core/query-builders/query";
import type { buildFilters, FilterModel } from "@/db/filters/registry";
import { db } from "@/db/index";
import type { PageOptions } from "@/db/pagination/types";
import type { relations } from "@/db/relations";

type Schema = typeof relations;
type ModelQuery = RelationalQueryBuilder<
	Schema,
	Schema[FilterModel],
	PgAsyncRelationalQueryHKT
>;

interface PageRequest {
	model: FilterModel;
	where: ReturnType<typeof buildFilters>;
	limit: number;
	offset: number;
	options: PageOptions<FilterModel>;
}

export async function fetchPage({
	model,
	where,
	limit,
	offset,
	options,
}: PageRequest) {
	const query: ModelQuery = db.query[model];
	const { columns, with: include, orderBy } = options;

	// Count matching IDs before pagination, without loading related rows.
	const matches = query.findMany({ columns: { id: true }, where });
	const [items, total] = await Promise.all([
		query.findMany({
			columns,
			with: include,
			where,
			orderBy: { ...orderBy, id: orderBy?.id ?? "asc" },
			limit,
			offset,
		}),
		db.$count(sql`(${matches.getSQL()}) as matched`),
	]);
	return { items, total };
}
