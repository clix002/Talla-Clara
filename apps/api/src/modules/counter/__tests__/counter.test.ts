import { counterSchema } from "@talla-clara/shared/schemas/counter";
import { testClient } from "hono/testing";
import { expect, it, vi } from "vitest";
import { z } from "zod";
import { app } from "@/app";

vi.mock("@/modules/products/infrastructure/repository", () => ({
	listProducts: vi.fn(),
}));

vi.mock("@/modules/counter/infrastructure/repository", () => ({
	readCounter: async () => ({ value: 10 }),
	changeCounter: async (delta: number) => ({
		value: delta === 0 ? 0 : 10 + delta,
	}),
}));

const counter = testClient(app).api.counter;

const operations = [
	["GET /api/counter", () => counter.$get(), 10],
	["POST /api/counter/increment", () => counter.increment.$post(), 11],
	["POST /api/counter/decrement", () => counter.decrement.$post(), 9],
	["POST /api/counter/reset", () => counter.reset.$post(), 0],
] as const;

it.each(operations)(
	"%s devuelve el contador según el contrato",
	async (_name, request, value) => {
		const response = await request();
		expect(response.status).toBe(200);
		expect(response.headers.get("content-type")).toContain("application/json");
		expect(counterSchema.parse(await response.json())).toEqual({ value });
	},
);

it("cubre todas las operaciones del contador publicadas en OpenAPI", async () => {
	const response = await app.request("/api/openapi.json");
	expect(response.status).toBe(200);
	const { paths } = await response.json();
	const items = z
		.record(z.string(), z.record(z.string(), z.unknown()))
		.parse(paths);
	const documented = Object.entries(items)
		.filter(
			([path]) => path === "/api/counter" || path.startsWith("/api/counter/"),
		)
		.flatMap(([path, item]) =>
			Object.keys(item)
				.filter((method) =>
					/^(get|post|put|patch|delete|head|options|trace)$/.test(method),
				)
				.map((method) => `${method.toUpperCase()} ${path}`),
		);
	expect(documented.sort()).toEqual(operations.map(([name]) => name).sort());
});
