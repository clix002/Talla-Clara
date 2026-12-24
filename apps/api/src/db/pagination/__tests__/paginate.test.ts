import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";
import { expect, it, vi } from "vitest";
import { createPaginator } from "@/db/pagination/paginate";

vi.mock("@/db/index", () => ({
	db: {
		transaction: (run: (tx: { execute: () => void }) => unknown) =>
			run({ execute: vi.fn() }),
	},
}));

it("calcula los límites y conserva los parámetros y filas de la consulta", async () => {
	const params = { page: 2, pageSize: 12 };
	const docs = [{ id: 1 }];
	const findMany = vi.fn(async () => docs);
	const query = vi.fn(async () => ({ findMany, total: 13 }));
	const result = await createPaginator(query)(params);
	expect(query).toHaveBeenCalledExactlyOnceWith(expect.anything(), params);
	expect(findMany).toHaveBeenCalledExactlyOnceWith({ limit: 12, offset: 12 });
	expect(result.docs).toBe(docs);
	expect(result.info).toEqual({
		page: 2,
		pageSize: 12,
		total: 13,
		totalPages: 2,
		hasNextPage: false,
		hasPreviousPage: true,
	});
});

it.each([
	[0, 0, false],
	[12, 1, false],
	[13, 2, true],
] as const)(
	"uses defaults for %i results",
	async (total, totalPages, hasNextPage) => {
		const paginate = createPaginator(async () => ({
			findMany: async () => [],
			total,
		}));
		const { info: pagination } = await paginate(paginationSchema.parse({}));
		expect(pagination).toEqual({
			page: 1,
			pageSize: 12,
			total,
			totalPages,
			hasNextPage,
			hasPreviousPage: false,
		});
	},
);

it.each([
	[0, 1, 0, 0],
	[12, 1, 1, 0],
	[13, 2, 2, 12],
])(
	"ajusta la página al último rango válido con %i registros",
	async (total, page, totalPages, offset) => {
		const findMany = vi.fn(async () => (total ? [{ id: total }] : []));
		const paginate = createPaginator(async () => ({ findMany, total }));
		const result = await paginate({ page: 99, pageSize: 12 });
		expect(findMany).toHaveBeenCalledExactlyOnceWith({ limit: 12, offset });
		expect(result.info).toMatchObject({
			page,
			total,
			totalPages,
			hasNextPage: false,
			hasPreviousPage: page > 1,
		});
		expect(result.docs).toEqual(total ? [{ id: total }] : []);
	},
);
