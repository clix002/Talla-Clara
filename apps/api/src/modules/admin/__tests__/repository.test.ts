import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";
import { expect, expectTypeOf, it, vi } from "vitest";
import { paginate } from "@/db/pagination/registry";

const { users, count } = vi.hoisted(() => ({
	users: vi.fn(),
	count: vi.fn(),
}));
vi.mock("@/db/index", () => {
	const tx = {
		execute: vi.fn(),
		query: { users: { findMany: users } },
		$count: count,
	};
	return {
		db: {
			transaction: (run: (client: typeof tx) => Promise<unknown>) => run(tx),
		},
	};
});

it("pagina los usuarios con las columnas públicas y los más recientes primero", async () => {
	expectTypeOf<keyof Parameters<typeof paginate.users>[0]>().toEqualTypeOf<
		"page" | "pageSize"
	>();
	const user = {
		id: "u1",
		name: "Cliente",
		email: "cliente@example.test",
		role: "user",
	};
	users.mockResolvedValueOnce([user]);
	count.mockResolvedValueOnce(13);
	const { docs, info } = await paginate.users(
		paginationSchema.parse({ page: 2, pageSize: 12 }),
	);
	expectTypeOf(docs).toEqualTypeOf<(typeof user)[]>();
	expect(docs).toEqual([user]);
	expect(info).toMatchObject({
		page: 2,
		total: 13,
		totalPages: 2,
		hasNextPage: false,
	});
	expect(users).toHaveBeenNthCalledWith(1, {
		columns: { id: true, name: true, email: true, role: true },
		orderBy: { createdAt: "desc", id: "desc" },
		limit: 12,
		offset: 12,
	});
	expect(count).toHaveBeenCalledOnce();
});
