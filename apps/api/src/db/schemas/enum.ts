import {
	collections,
	productSlots,
} from "@talla-clara/shared/schemas/product.schema";
import { pgEnum } from "drizzle-orm/pg-core";

export const collection = pgEnum("collection", collections);
export const slot = pgEnum("slot", productSlots);
