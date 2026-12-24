import { roles } from "@talla-clara/shared/schemas/auth.schema";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import { auth } from "@/modules/auth/auth";

type Session = typeof auth.$Infer.Session;
export type AuthEnv = { Variables: { user: Session["user"] } };

export async function getViewerId(c: Context) {
	c.header("Cache-Control", "private, no-store");
	if (!c.req.header("cookie")) return;
	const session = await auth.api.getSession({ headers: c.req.raw.headers });
	return session?.user.id;
}

export const requireAuth = createMiddleware<AuthEnv>(async (c, next) => {
	c.header("Cache-Control", "private, no-store");
	const session = await auth.api.getSession({ headers: c.req.raw.headers });
	if (!session) return c.json({ error: "Inicia sesión para continuar." }, 401);
	c.set("user", session.user);
	await next();
});
export const requireAdmin = createMiddleware<AuthEnv>(async (c, next) => {
	if (c.get("user").role !== roles.admin)
		return c.json({ error: "Acceso restringido." }, 403);
	await next();
});
