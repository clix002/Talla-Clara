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
	return db.transaction(
		async (tx) => {
			await tx.execute(sql`SET LOCAL statement_timeout = '3s'`);
			const query: ModelQuery = tx.query[model];
			const { columns, with: include, orderBy } = options;
			const items = await query.findMany({
				columns,
				with: include,
				where,
				orderBy: { ...orderBy, id: orderBy?.id ?? "asc" },
				limit,
				offset,
			});

			// Count matching IDs in the same snapshot, without loading related rows.
			const matches = query.findMany({ columns: { id: true }, where });
			const total = await tx.$count(sql`(${matches.getSQL()}) as matched`);
			return { items, total };
		},
		{ isolationLevel: "repeatable read", accessMode: "read only" },
	);
}
