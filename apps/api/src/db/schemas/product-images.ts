import { pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { colors } from "@/db/schemas/colors";
import { products } from "@/db/schemas/products";

export const productImages = pgTable(
	"product_images",
	{
		productId: text("product_id")
			.notNull()
			.references(() => products.id, { onDelete: "cascade" }),
		colorId: text("color_id")
			.notNull()
			.references(() => colors.id),
		imageKey: text("image_key").notNull(),
	},
	(t) => [primaryKey({ columns: [t.productId, t.colorId] })],
);
