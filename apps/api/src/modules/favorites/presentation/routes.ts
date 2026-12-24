import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";
import { productDetailParamsSchema } from "@talla-clara/shared/schemas/product-detail.schema";
import { productListSchema } from "@talla-clara/shared/schemas/product-list.schema";
import { type AuthEnv, requireAuth } from "@/modules/auth/guards";
import {
	getFavoriteProducts,
	removeProductFavorite,
	saveProductFavorite,
} from "@/modules/favorites/application/favorites";

const errorResponse = {
	"application/json": { schema: z.object({ error: z.string() }) },
};

const listFavorites = createRoute({
	method: "get",
	path: "/products",
	tags: ["Favoritos"],
	summary: "Listar productos favoritos del usuario autenticado",
	middleware: [requireAuth] as const,
	request: { query: paginationSchema },
	responses: {
		200: {
			description: "Productos favoritos paginados",
			content: { "application/json": { schema: productListSchema } },
		},
		400: { description: "Paginación inválida", content: errorResponse },
		401: { description: "No autenticado", content: errorResponse },
	},
});

const saveFavoriteRoute = createRoute({
	method: "put",
	path: "/{productId}",
	tags: ["Favoritos"],
	summary: "Guardar un producto en favoritos",
	middleware: [requireAuth] as const,
	request: { params: productDetailParamsSchema },
	responses: {
		204: { description: "Guardado en favoritos" },
		400: { description: "Identificador inválido", content: errorResponse },
		401: { description: "No autenticado", content: errorResponse },
		404: { description: "Producto no encontrado", content: errorResponse },
	},
});

const removeFavoriteRoute = createRoute({
	method: "delete",
	path: "/{productId}",
	tags: ["Favoritos"],
	summary: "Quitar un producto de favoritos",
	middleware: [requireAuth] as const,
	request: { params: productDetailParamsSchema },
	responses: {
		204: { description: "Eliminado de favoritos" },
		400: { description: "Identificador inválido", content: errorResponse },
		401: { description: "No autenticado", content: errorResponse },
	},
});

export const favoriteRoutes = new OpenAPIHono<AuthEnv>({
	defaultHook: (result, c) => {
		if (!result.success)
			return c.json({ error: result.error.issues[0].message }, 400);
	},
})
	.openapi(listFavorites, async (c) =>
		c.json(
			await getFavoriteProducts(c.get("user").id, c.req.valid("query")),
			200,
		),
	)
	.openapi(saveFavoriteRoute, async (c) => {
		const { productId } = c.req.valid("param");
		const saved = await saveProductFavorite(c.get("user").id, productId);
		if (!saved) return c.json({ error: "Producto no encontrado." }, 404);
		return c.body(null, 204);
	})
	.openapi(removeFavoriteRoute, async (c) => {
		const { productId } = c.req.valid("param");
		await removeProductFavorite(c.get("user").id, productId);
		return c.body(null, 204);
	});
