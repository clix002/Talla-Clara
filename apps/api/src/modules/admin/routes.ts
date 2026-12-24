import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { adminUsersListSchema } from "@talla-clara/shared/schemas/admin.schema";
import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";
import { paginateUsers } from "@/modules/admin/repository";
import { type AuthEnv, requireAdmin, requireAuth } from "@/modules/auth/guards";

const errorResponse = {
	"application/json": { schema: z.object({ error: z.string() }) },
};

const listUsers = createRoute({
	method: "get",
	path: "/users",
	tags: ["Administración"],
	summary: "Listar usuarios registrados",
	middleware: [requireAuth, requireAdmin] as const,
	request: { query: paginationSchema },
	responses: {
		200: {
			description: "Usuarios paginados",
			content: { "application/json": { schema: adminUsersListSchema } },
		},
		400: { description: "Paginación inválida", content: errorResponse },
		401: { description: "No autenticado", content: errorResponse },
		403: { description: "Acceso restringido", content: errorResponse },
	},
});

export const adminRoutes = new OpenAPIHono<AuthEnv>({
	defaultHook: (result, c) => {
		if (!result.success)
			return c.json({ error: result.error.issues[0].message }, 400);
	},
}).openapi(listUsers, async (c) =>
	c.json(await paginateUsers(c.req.valid("query")), 200),
);
