import { sql } from "drizzle-orm";
import type { buildFilters, FilterModel } from "@/db/filters/registry";
import { db } from "@/db/index";
import type { PageOptions } from "@/db/pagination/types";

interface PageRequest {
	model: FilterModel;
	where: ReturnType<typeof buildFilters>;
	limit: number;
	offset: number;
	options: PageOptions<FilterModel>;
}

export function fetchPage({
	model,
	where,
	limit,
	offset,
	options,
}: PageRequest) {
	return db.transaction(
		async (tx) => {
			await tx.execute(sql`SET LOCAL statement_timeout = '3s'`);
			const query = tx.query[model];
			const items = await query.findMany({
				...options,
				where,
				orderBy: { id: "asc" },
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
