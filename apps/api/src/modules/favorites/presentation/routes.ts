import { Hono } from "hono";

import { validatePagination } from "@/middlewares/validate-pagination";
import { requireAuth } from "@/modules/auth/guards";
import { getFavoriteProducts } from "@/modules/favorites/application/favorites";
import {
	removeFavorite,
	saveFavorite,
} from "@/modules/favorites/infrastructure/repository";

export const favoriteRoutes = new Hono()
	.use("*", requireAuth)
	.get("/products", validatePagination, async (c) =>
		c.json(await getFavoriteProducts(c.get("user").id, c.req.valid("query"))),
	)
	.put("/:productId", async (c) => {
		const saved = await saveFavorite(
			c.get("user").id,
			c.req.param("productId"),
		);
		if (!saved) return c.json({ error: "Producto no encontrado." }, 404);
		return c.body(null, 204);
	})
	.delete("/:productId", async (c) => {
		await removeFavorite(c.get("user").id, c.req.param("productId"));
		return c.body(null, 204);
	});
