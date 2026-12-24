import { OpenAPIHono } from "@hono/zod-openapi";
import { Scalar } from "@scalar/hono-api-reference";
import { HTTPException } from "hono/http-exception";
import { adminRoutes } from "@/modules/admin/routes";
import { auth } from "@/modules/auth/auth";
import { favoriteRoutes } from "@/modules/favorites/presentation/routes";
import { products } from "@/modules/products/index";

const api = new OpenAPIHono()
	.route("/api/products", products)
	.route("/api/favorites", favoriteRoutes)
	.route("/api/admin", adminRoutes);
export const app = api;
app.on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw));

export type AppType = typeof app;

api.doc31("/api/openapi.json", {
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
