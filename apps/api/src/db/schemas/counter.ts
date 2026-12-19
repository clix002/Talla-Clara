import { integer, pgTable } from "drizzle-orm/pg-core";

export const counters = pgTable("counters", {
	id: integer().primaryKey(),
	value: integer().notNull().default(0),
});
