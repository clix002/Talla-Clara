import { roles } from "@talla-clara/shared/schemas/auth.schema";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import { auth } from "@/modules/auth/auth";

type Session = typeof auth.$Infer.Session;
export type AuthEnv = { Variables: { user: Session["user"] } };

async function getSession(c: Context) {
	const { headers, response } = await auth.api.getSession({
		headers: c.req.raw.headers,
		returnHeaders: true,
	});
	headers.forEach((value, key) => {
		if (key.toLowerCase() === "set-cookie")
			c.header(key, value, { append: true });
	});
	return response;
}

export async function getViewerId(c: Context) {
	c.header("Cache-Control", "private, no-store");
	if (!c.req.header("cookie")) return;
	const session = await getSession(c);
	return session?.user.id;
}

export const requireAuth = createMiddleware<AuthEnv>(async (c, next) => {
	c.header("Cache-Control", "private, no-store");
	const session = await getSession(c);
	if (!session) return c.json({ error: "Inicia sesión para continuar." }, 401);
	c.set("user", session.user);
	await next();
});
export const requireAdmin = createMiddleware<AuthEnv>(async (c, next) => {
	if (c.get("user").role !== roles.admin)
		return c.json({ error: "Acceso restringido." }, 403);
	await next();
});
