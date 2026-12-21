import { sql } from "drizzle-orm";
import type { buildFilters, FilterModel } from "@/db/filters/registry";
import type { PageOptions } from "@/db/pagination/types";
import { readTransaction } from "@/db/read-transaction";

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
	return readTransaction(async (tx) => {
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
	});
}
