import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
	productListQuerySchema,
	productListSchema,
} from "@talla-clara/shared/schemas/products";
import { getProductList } from "@/modules/products/application/list-products";

const errorResponse = {
	"application/json": { schema: z.object({ error: z.string() }) },
};
const list = createRoute({
	method: "get",
	path: "/",
	summary: "Listar productos",
	description:
		"Repite colors, sizes o categories para elegir varios valores. El precio mínimo, los colores y las tallas corresponden a las variantes que cumplen todos los filtros. Se excluyen los productos sin variantes.",
	tags: ["Productos"],
	request: { query: productListQuerySchema },
	responses: {
		200: {
			description: "Productos en docs y datos de paginación en info",
			content: { "application/json": { schema: productListSchema } },
		},
		400: {
			description: "Filtros o paginación inválidos",
			content: errorResponse,
		},
		500: { description: "Error interno del servidor", content: errorResponse },
	},
});

export const products = new OpenAPIHono().openapi(
	list,
	async (c) => c.json(await getProductList(c.req.valid("query")), 200),
	(result, c) => {
		if (!result.success)
			return c.json({ error: result.error.issues[0].message }, 400);
	},
);
