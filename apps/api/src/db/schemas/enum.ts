import { pgEnum } from "drizzle-orm/pg-core";

export const collection = pgEnum("collection", ["men", "women"]);
export const slot = pgEnum("slot", ["upper", "lower", "footwear"]);
