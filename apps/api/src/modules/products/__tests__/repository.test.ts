import { productListQuerySchema } from "@talla-clara/shared/schemas/product-filters.schema";
import { sql } from "drizzle-orm";
import { expect, expectTypeOf, it, vi } from "vitest";
import { paginateProducts } from "@/modules/products/infrastructure/repository";

const { query, count } = vi.hoisted(() => ({
	query: vi.fn(),
	count: vi.fn(),
}));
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
		.mockReturnValueOnce({ getSQL: () => sql`select 1` })
		.mockResolvedValueOnce(rows);
	count.mockReset().mockResolvedValue(total);
}

it("aplica la misma búsqueda al listado y al conteo", async () => {
	setup(13, [{ name: "Polo" }]);
	const result = await paginateProducts(
		productListQuerySchema.parse({ page: "2", pageSize: "12", search: "Polo" }),
	);
	expectTypeOf(result.docs[0].name).toBeString();
	expect(result.docs).toEqual([{ name: "Polo" }]);
	expect(result.info.total).toBe(13);
	expect(query).toHaveBeenNthCalledWith(
		2,
		expect.objectContaining({ limit: 12, offset: 12, orderBy: { id: "asc" } }),
	);
	expect(query.mock.calls[0][0].where).toBe(query.mock.calls[1][0].where);
	expect(query.mock.calls[0][0].where.name).toEqual({ ilike: "%Polo%" });
});

it("infers nested relations and keeps a stable sort", async () => {
	setup(0);
	const result = await paginateProducts(productListQuerySchema.parse({}));
	expectTypeOf<
		(typeof result.docs)[number]["variants"][number]["color"]["name"]
	>().toBeString();
	expect(query).toHaveBeenNthCalledWith(
		2,
		expect.objectContaining({ orderBy: { id: "asc" } }),
	);
});
