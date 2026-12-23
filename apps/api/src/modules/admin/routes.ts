import { Hono } from "hono";
import { paginate } from "@/db/pagination/registry";
import { validatePagination } from "@/middlewares/validate-pagination";
import { requireAdmin, requireAuth } from "@/modules/auth/guards";

export const adminRoutes = new Hono().get(
	"/users",
	requireAuth,
	requireAdmin,
	validatePagination,
	async (c) => {
		return c.json(await paginate.users(c.req.valid("query")));
	},
);
