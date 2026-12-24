import { sql } from "drizzle-orm";
import {
	char,
	check,
	index,
	integer,
	pgTable,
	text,
	unique,
} from "drizzle-orm/pg-core";
import { colors } from "@/db/schemas/colors";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";

export const variants = pgTable(
	"variants",
	{
		id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
		productId: text("product_id")
			.notNull()
			.references(() => products.id),
		colorId: text("color_id")
			.notNull()
			.references(() => colors.id),
		sizeId: text("size_id")
			.notNull()
			.references(() => sizes.id),
		priceCents: integer("price_cents").notNull(),
		currency: char("currency", { length: 3 }).notNull(),
		stock: integer("stock").notNull().default(0),
	},
	(t) => [
		unique("variants_product_color_size").on(t.productId, t.colorId, t.sizeId),
		index("variants_color_idx").on(t.colorId),
		index("variants_size_idx").on(t.sizeId),
		index("variants_price_idx").on(t.priceCents, t.id),
		check("variants_stock_nonnegative", sql`${t.stock} >= 0`),
		check("variants_price_nonnegative", sql`${t.priceCents} >= 0`),
	],
);
