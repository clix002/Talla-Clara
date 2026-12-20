import { pgTable, text } from "drizzle-orm/pg-core";
import { collection } from "@/db/schemas/enum";

export const models = pgTable("models", {
	id: text("id").primaryKey(),
	collection: collection("collection").notNull(),
	glbKey: text("glb_key").notNull(),
	zonesKey: text("zones_key").notNull(),
});
