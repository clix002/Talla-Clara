import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import {
	productDetailParamsSchema,
	productDetailSchema,
} from "@talla-clara/shared/schemas/product-detail.schema";
import { productListQuerySchema } from "@talla-clara/shared/schemas/product-filters.schema";
import { productListSchema } from "@talla-clara/shared/schemas/product-list.schema";
import {
	productOptionsQuerySchema,
	productOptionsSchema,
} from "@talla-clara/shared/schemas/product-options.schema";
import { getViewerId } from "@/modules/auth/guards";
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
		"Repite colors, sizes o categories para elegir varios valores. defaultVariant contiene la variante de menor precio que cumple los filtros. En caso de empate se elige el ID más bajo. El precio mínimo, los colores y las tallas corresponden a las variantes que cumplen todos los filtros. Se excluyen los productos sin variantes.",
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
		async (c) =>
			c.json(
				await getProductList({
					...c.req.valid("query"),
					viewerId: await getViewerId(c),
				}),
				200,
			),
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
			request: { query: productOptionsQuerySchema },
			responses: {
				200: {
					description:
						"Tallas por categoría y tallas seleccionadas. Sin categorías se muestran las tallas de ropa.",
					content: { "application/json": { schema: productOptionsSchema } },
				},
			},
		}),
		async (c) => c.json(await getProductOptions(c.req.valid("query")), 200),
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
			const product = await getProductDetail(productId, await getViewerId(c));
			if (!product) return c.json({ error: "Producto no encontrado" }, 404);
			return c.json(product, 200);
		},
		(result, c) => {
			if (!result.success)
				return c.json({ error: result.error.issues[0].message }, 400);
		},
	);
