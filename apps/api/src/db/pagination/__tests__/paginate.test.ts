import { sql } from "drizzle-orm";
import { expect, expectTypeOf, it, vi } from "vitest";
import { paginate } from "@/db/pagination/paginate";

const { query, count } = vi.hoisted(() => ({ query: vi.fn(), count: vi.fn() }));
vi.mock("@/db/index", () => {
	const tx = {
		execute: vi.fn(),
		query: { products: { findMany: query } },
		$count: count,
	};
	return {
		db: {
			transaction: (run: (client: typeof tx) => Promise<unknown>) => run(tx),
		},
	};
});

function setup(total: number, rows: object[] = []) {
	query
		.mockReset()
		.mockResolvedValueOnce(rows)
		.mockReturnValueOnce({ getSQL: () => sql`select 1` });
	count.mockReset().mockResolvedValue(total);
}

it("preserves the selection and uses the requested limit and offset", async () => {
	setup(13, [{ name: "Polo" }]);
	const result = await paginate(
		"products",
		{ page: "2", pageSize: "12", search: "Polo" },
		{ columns: { name: true } },
	);
	expectTypeOf(result.items).toEqualTypeOf<{ name: string }[]>();
	expect(result.items).toEqual([{ name: "Polo" }]);
	expect(result.pagination).toEqual({
		page: 2,
		pageSize: 12,
		total: 13,
		totalPages: 2,
		hasNextPage: false,
		hasPreviousPage: true,
	});
	expect(query).toHaveBeenNthCalledWith(
		1,
		expect.objectContaining({ limit: 12, offset: 12, orderBy: { id: "asc" } }),
	);
	expect(query.mock.calls[0][0].where).toBe(query.mock.calls[1][0].where);
	expect(query.mock.calls[0][0].where.name).toEqual({ ilike: "%Polo%" });
});

it.each([
	[0, 0, false],
	[12, 1, false],
	[13, 2, true],
] as const)(
	"uses defaults for %i results",
	async (total, totalPages, hasNextPage) => {
		setup(total);
		const { pagination } = await paginate("products", {});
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

it("retains the total beyond the last page", async () => {
	setup(2);
	const result = await paginate("products", { page: 3 });
	expect(result.items).toEqual([]);
	expect(result.pagination).toMatchObject({
		total: 2,
		totalPages: 1,
		hasNextPage: false,
	});
});

it.each([
	{ page: 0 },
	{ page: -1 },
	{ page: "1.5" },
	{ pageSize: "" },
	{ pageSize: 101 },
])("rejects invalid input before executing queries %o", async (input) => {
	setup(0);
	await expect(paginate("products", input)).rejects.toThrow();
	expect(query).not.toHaveBeenCalled();
});

it("infers nested relations and keeps a stable sort", async () => {
	setup(0);
	const result = await paginate(
		"products",
		{},
		{
			columns: { name: true },
			with: {
				variants: {
					columns: { id: true },
					with: { color: { columns: { name: true } } },
				},
			},
			orderBy: { name: "desc" },
		},
	);
	expectTypeOf<
		(typeof result.items)[number]["variants"][number]["color"]
	>().toEqualTypeOf<{
		name: string;
	}>();
	expect(query).toHaveBeenNthCalledWith(
		1,
		expect.objectContaining({ orderBy: { name: "desc", id: "asc" } }),
	);
});
