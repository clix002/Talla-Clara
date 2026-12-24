import { Hono } from "hono";
import { expect, it, vi } from "vitest";
import { validatePagination } from "@/middlewares/validate-pagination";

it.each(["page=0", "page=-1", "page=1.5", "pageSize=", "pageSize=101"])(
	"rechaza %s antes de ejecutar la ruta",
	async (query) => {
		const handler = vi.fn(() => new Response());
		const app = new Hono().get("/", validatePagination, handler);
		const response = await app.request(`/?${query}`);
		expect(response.status).toBe(400);
		expect(await response.json()).toEqual({ error: "Paginación inválida." });
		expect(handler).not.toHaveBeenCalled();
	},
);
