import { pgTable, text } from "drizzle-orm/pg-core";
import { collection } from "./enum.js";

export const models = pgTable("models", {
	id: text("id").primaryKey(),
	collection: collection("collection").notNull(),
	glbKey: text("glb_key").notNull(),
	zonesKey: text("zones_key").notNull(),
});
