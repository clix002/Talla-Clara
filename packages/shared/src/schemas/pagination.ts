import { z } from "zod";

const positiveInteger = z
	.union([z.number(), z.string().regex(/^\d+$/).transform(Number)])
	.pipe(z.int32().positive());

export const paginationSchema = z.object({
	page: positiveInteger.default(1),
	pageSize: positiveInteger.pipe(z.number().max(100)).default(12),
});

export type PaginationInput = z.input<typeof paginationSchema>;

export const pageInfoSchema = z.object({
	page: z.int().positive(),
	pageSize: z.int().min(1).max(100),
	total: z.int().nonnegative(),
	totalPages: z.int().nonnegative(),
	hasNextPage: z.boolean(),
	hasPreviousPage: z.boolean(),
});
