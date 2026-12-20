import { pgTable, text, unique } from "drizzle-orm/pg-core";

export const sizes = pgTable(
	"sizes",
	{
		id: text("id").primaryKey(),
		system: text("system").notNull(),
		label: text("label").notNull(),
	},
	(t) => [unique("sizes_system_label").on(t.system, t.label)],
);
