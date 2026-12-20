import { char, pgTable, text } from "drizzle-orm/pg-core";

export const colors = pgTable("colors", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	hex: char("hex", { length: 7 }).notNull(),
});
