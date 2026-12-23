import type {
	Page,
	Pagination,
} from "@talla-clara/shared/schemas/pagination.schema";
import { pageInfo } from "@/db/pagination/page";
import { readTransaction, type Transaction } from "@/db/read-transaction";

export interface PageBounds {
	limit: number;
	offset: number;
}

interface PageQuery<Row> {
	total: number;
	findMany: (bounds: PageBounds) => PromiseLike<Row[]>;
}

export function createPaginator<Params extends Pagination, Row>(
	query: (tx: Transaction, params: Params) => Promise<PageQuery<Row>>,
) {
	return (params: Params): Promise<Page<Row>> =>
		readTransaction(async (tx) => {
			const { total, findMany } = await query(tx, params);
			const info = pageInfo(params, total);
			const docs = await findMany({
				limit: info.pageSize,
				offset: (info.page - 1) * info.pageSize,
			});
			return { docs, info };
		});
}
