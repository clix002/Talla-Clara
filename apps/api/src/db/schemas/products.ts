import { index, pgTable, text, unique } from "drizzle-orm/pg-core";
import { categories } from "@/db/schemas/categories";
import { slot } from "@/db/schemas/enum";
import { models } from "@/db/schemas/models";

export const products = pgTable(
	"products",
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		description: text("description").notNull(),
		categoryId: text("category_id")
			.notNull()
			.references(() => categories.id),
		modelId: text("model_id")
			.notNull()
			.references(() => models.id),
		slot: slot("slot").notNull(),
		imageKey: text("image_key"),
	},
	(t) => [
		unique("products_model_slot").on(t.modelId, t.slot),
		index("products_category_idx").on(t.categoryId),
	],
);

export type ProductId = typeof products.$inferSelect.id;
