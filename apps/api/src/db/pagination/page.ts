import {
	type PaginationInput,
	paginationSchema,
} from "@talla-clara/shared/schemas/pagination.schema";

export function parsePage(input: PaginationInput) {
	const { page, pageSize } = paginationSchema.parse(input);
	return { page, pageSize, limit: pageSize, offset: (page - 1) * pageSize };
}

export function pageInfo(
	{ page, pageSize }: ReturnType<typeof parsePage>,
	total: number,
) {
	const totalPages = Math.ceil(total / pageSize);
	return {
		page,
		pageSize,
		total,
		totalPages,
		hasNextPage: page < totalPages,
		hasPreviousPage: page > 1,
	};
}
