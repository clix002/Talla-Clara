import { pgEnum } from "drizzle-orm/pg-core";

export const collection = pgEnum("collection", ["hombre", "mujer"]);
export const slot = pgEnum("slot", ["upper", "lower", "footwear"]);
