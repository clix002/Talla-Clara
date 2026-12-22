import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
	productDetailParamsSchema,
	productDetailSchema,
	productListQuerySchema,
	productListSchema,
	productOptionsSchema,
} from "@talla-clara/shared/schemas/products";
import { getProductDetail } from "@/modules/products/application/get-product-detail";
import { getProductList } from "@/modules/products/application/list-products";
import { getProductOptions } from "@/modules/products/infrastructure/options";

const errorResponse = {
	"application/json": { schema: z.object({ error: z.string() }) },
};
const list = createRoute({
	method: "get",
	path: "/",
	summary: "Listar productos",
	description:
		"Repite colors, sizes o categories para elegir varios valores. variantId identifica la variante de menor precio que cumple los filtros. En caso de empate se elige el ID más bajo. El precio mínimo, los colores y las tallas corresponden a las variantes que cumplen todos los filtros. Se excluyen los productos sin variantes.",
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

export const products = new OpenAPIHono()
	.openapi(
		list,
		async (c) => c.json(await getProductList(c.req.valid("query")), 200),
		(result, c) => {
			if (!result.success)
				return c.json({ error: result.error.issues[0].message }, 400);
		},
	)
	.openapi(
		createRoute({
			method: "get",
			path: "/options",
			tags: ["Productos"],
			summary: "Opciones de filtro de productos",
			responses: {
				200: {
					description: "Opciones disponibles",
					content: { "application/json": { schema: productOptionsSchema } },
				},
			},
		}),
		async (c) => c.json(await getProductOptions(), 200),
	)
	.openapi(
		createRoute({
			method: "get",
			path: "/{productId}",
			summary: "Consultar un producto con todas sus variantes",
			tags: ["Productos"],
			request: { params: productDetailParamsSchema },
			responses: {
				200: {
					description: "Detalle, precio y stock por variante",
					content: { "application/json": { schema: productDetailSchema } },
				},
				400: { description: "Identificador inválido", content: errorResponse },
				404: {
					description: "Producto inexistente o sin variantes",
					content: errorResponse,
				},
				500: {
					description: "Error interno del servidor",
					content: errorResponse,
				},
			},
		}),
		async (c) => {
			const { productId } = c.req.valid("param");
			const product = await getProductDetail(productId);
			if (!product) return c.json({ error: "Producto no encontrado" }, 404);
			return c.json(product, 200);
		},
		(result, c) => {
			if (!result.success)
				return c.json({ error: result.error.issues[0].message }, 400);
		},
	);
