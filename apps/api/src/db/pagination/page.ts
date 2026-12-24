import type { Pagination } from "@talla-clara/shared/schemas/pagination.schema";

export function pageInfo(
	{ page: requestedPage, pageSize }: Pagination,
	total: number,
) {
	const totalPages = Math.ceil(total / pageSize);
	const page = Math.min(requestedPage, Math.max(1, totalPages));
	return {
		page,
		pageSize,
		total,
		totalPages,
		hasNextPage: page < totalPages,
		hasPreviousPage: page > 1,
	};
}
