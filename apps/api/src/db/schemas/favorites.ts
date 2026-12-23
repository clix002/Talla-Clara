import { pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { user } from "@/db/schemas/auth";
import { products } from "@/db/schemas/products";
export const favorites = pgTable(
	"favorites",
	{
		userId: text("user_id")
			.notNull()
			.references(() => user.id, { onDelete: "cascade" }),
		productId: text("product_id")
			.notNull()
			.references(() => products.id, { onDelete: "cascade" }),
	},
	(t) => [primaryKey({ columns: [t.userId, t.productId] })],
);
