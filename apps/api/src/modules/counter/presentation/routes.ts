import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { counterSchema } from "@talla-clara/shared/schemas/counter";
import {
	changeCounter,
	readCounter,
} from "@/modules/counter/infrastructure/repository";

const responses = {
	500: {
		description: "Error interno del servidor",
		content: {
			"application/json": { schema: z.object({ error: z.string() }) },
		},
	},
	200: {
		description: "Valor actual del contador",
		content: { "application/json": { schema: counterSchema } },
	},
};

function operation<const Path extends string>(path: Path, summary: string) {
	return createRoute({
		method: "post",
		path,
		summary,
		tags: ["Contador"],
		responses,
	});
}

export const counter = new OpenAPIHono()
	.openapi(
		createRoute({
			method: "get",
			path: "/",
			summary: "Consultar el contador",
			tags: ["Contador"],
			responses,
		}),
		async (c) => c.json(await readCounter(), 200),
	)
	.openapi(operation("/increment", "Sumar uno"), async (c) =>
		c.json(await changeCounter(1), 200),
	)
	.openapi(operation("/decrement", "Restar uno"), async (c) =>
		c.json(await changeCounter(-1), 200),
	)
	.openapi(operation("/reset", "Reiniciar a cero"), async (c) =>
		c.json(await changeCounter(0), 200),
	);
