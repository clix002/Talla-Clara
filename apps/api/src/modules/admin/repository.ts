import { createPaginator, type PageBounds } from "@/db/pagination/paginate";
import type { Transaction } from "@/db/read-transaction";
import { user } from "@/db/schemas/auth";

export async function queryUsers(tx: Transaction) {
	const total = await tx.$count(user);
	return {
		total,
		findMany: (bounds: PageBounds) =>
			tx.query.users.findMany({
				...bounds,
				columns: { id: true, name: true, email: true, role: true },
				orderBy: { createdAt: "desc", id: "desc" },
			}),
	};
}

export const paginateUsers = createPaginator(queryUsers);
