import { z } from "zod";

export const changeFavoriteSchema = z.object({
	productId: z.string(),
	userId: z.string(),
	save: z.boolean(),
});

export type ChangeFavorite = z.infer<typeof changeFavoriteSchema>;
