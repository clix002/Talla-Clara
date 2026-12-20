import { OpenAPIHono } from "@hono/zod-openapi";
import { Scalar } from "@scalar/hono-api-reference";
import { HTTPException } from "hono/http-exception";
import { counter } from "@/modules/counter/index";
import { products } from "@/modules/products/index";

export const app = new OpenAPIHono()
	.route("/api/counter", counter)
	.route("/api/products", products);

export type AppType = typeof app;

app.doc31("/api/openapi.json", {
	openapi: "3.1.0",
	info: { title: "Talla Clara", version: "1.0.0" },
});
app.get("/api/docs", Scalar({ url: "/api/openapi.json" }));

app.notFound((c) => c.json({ error: "Ruta no encontrada" }, 404));

app.onError((err, c) => {
	if (err instanceof HTTPException && err.status < 500) {
		if (err.res) return err.getResponse();
		return c.json({ error: err.message || "Solicitud inválida" }, err.status);
	}
	console.error(err);
	return c.json(
		{ error: "Error interno del servidor" },
		err instanceof HTTPException ? err.status : 500,
	);
});
