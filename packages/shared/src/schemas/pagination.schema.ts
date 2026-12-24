import { queryInteger } from "@talla-clara/shared/schemas/query.schema";
import { z } from "zod";

export const DEFAULT_PAGE_SIZE = 12;
const positiveInteger = queryInteger.pipe(z.number().positive());

export const paginationSchema = z.object({
	page: positiveInteger.default(1),
	pageSize: positiveInteger
		.pipe(z.number().max(100))
		.default(DEFAULT_PAGE_SIZE),
});

export type Pagination = z.output<typeof paginationSchema>;

export const pageInfoSchema = z.object({
	page: z.int().positive(),
	pageSize: z.int().min(1).max(100),
	total: z.int().nonnegative(),
	totalPages: z.int().nonnegative(),
	hasNextPage: z.boolean(),
	hasPreviousPage: z.boolean(),
});
export type PageInfo = z.output<typeof pageInfoSchema>;

export interface Page<Row> {
	docs: Row[];
	info: PageInfo;
}
