import { zValidator } from "@hono/zod-validator";
import { paginationSchema } from "@talla-clara/shared/schemas/pagination.schema";

export const validatePagination = zValidator(
	"query",
	paginationSchema,
	(result, c) => {
		if (!result.success) return c.json({ error: "Paginación inválida." }, 400);
	},
);
