import type { GarmentMeasurements } from "@talla-clara/shared/schemas/product-measurements.schema";
import { boolean, jsonb, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { products } from "@/db/schemas/products";
import { sizes } from "@/db/schemas/sizes";

export const productMeasurements = pgTable(
	"product_measurements",
	{
		productId: text("product_id")
			.notNull()
			.references(() => products.id, { onDelete: "cascade" }),
		sizeId: text("size_id")
			.notNull()
			.references(() => sizes.id),
		centimeters: jsonb("centimeters").$type<GarmentMeasurements>().notNull(),
		isExample: boolean("is_example").notNull().default(false),
	},
	(t) => [primaryKey({ columns: [t.productId, t.sizeId] })],
);
