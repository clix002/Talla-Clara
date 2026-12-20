import {
	collections,
	productSlots,
} from "@talla-clara/shared/schemas/products";
import { pgEnum } from "drizzle-orm/pg-core";

export const collection = pgEnum("collection", collections);
export const slot = pgEnum("slot", productSlots);
