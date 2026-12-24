import { HTTPException } from "hono/http-exception";
import { testClient } from "hono/testing";
import { expect, it, vi } from "vitest";
import { app } from "@/app";
import { paginateProducts } from "@/modules/products/infrastructure/repository";

vi.mock("@/db", () => ({ db: {} }));
vi.mock("@/modules/auth/auth", () => ({ auth: {} }));

vi.mock("@/modules/products/infrastructure/options", () => ({
	getProductOptions: vi.fn(),
}));

vi.mock("@/modules/products/infrastructure/repository", () => ({
	paginateProducts: vi.fn(),
	findProductById: vi.fn(),
	queryProductPage: vi.fn(),
}));

it("devuelve JSON para rutas desconocidas", async () => {
	const res = await app.request("/api/desconocida");
	expect(res.status).toBe(404);
	expect(await res.json()).toEqual({ error: "Ruta no encontrada" });
});

it("conserva el estado y el mensaje público de una excepción HTTP", async () => {
	vi.mocked(paginateProducts).mockRejectedValueOnce(
		new HTTPException(409, { message: "Conflicto" }),
	);
	const res = await testClient(app).api.products.$get({ query: {} });
	expect(res.status).toBe(409);
	expect(await res.json()).toEqual({ error: "Conflicto" });
});

it("oculta los detalles de errores internos", async () => {
	const log = vi.spyOn(console, "error").mockImplementation(() => {});
	try {
		vi.mocked(paginateProducts).mockRejectedValueOnce(
			new Error("detalle interno"),
		);
		const res = await testClient(app).api.products.$get({ query: {} });
		expect(res.status).toBe(500);
		expect(await res.json()).toEqual({ error: "Error interno del servidor" });
	} finally {
		log.mockRestore();
	}
});
