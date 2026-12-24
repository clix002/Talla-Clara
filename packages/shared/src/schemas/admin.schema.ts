import { pageInfoSchema } from "@talla-clara/shared/schemas/pagination.schema";
import { z } from "zod";

export const adminUserSchema = z.object({
	id: z.string(),
	name: z.string(),
	email: z.string(),
	role: z.string(),
});

export const adminUsersListSchema = z.object({
	docs: z.array(adminUserSchema),
	info: pageInfoSchema,
});

export type AdminUser = z.infer<typeof adminUserSchema>;
export type AdminUsersList = z.infer<typeof adminUsersListSchema>;
