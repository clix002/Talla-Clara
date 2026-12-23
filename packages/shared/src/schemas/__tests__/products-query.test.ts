import {
	productFiltersSchema,
	productListQuerySchema,
} from "@talla-clara/shared/schemas/product-filters.schema";
import { expect, it } from "vitest";

it("acepta los números del cliente y los parámetros de texto de la URL", () => {
	const query = { page: 2, minPriceCents: 0, maxPriceCents: 1500 };
	const url = { page: "2", minPriceCents: "0", maxPriceCents: "1500" };
	expect(productListQuerySchema.parse(query)).toMatchObject(query);
	expect(productListQuerySchema.parse(url)).toMatchObject(query);
});

it.each([
	{ page: 0 },
	{ minPriceCents: -1 },
	{ maxPriceCents: "1.5" },
	{ minPriceCents: "" },
])("rechaza parámetros inválidos %o", (query) => {
	expect(productListQuerySchema.safeParse(query).success).toBe(false);
});

it("mantiene los favoritos fuera del contrato público", () => {
	for (const schema of [productFiltersSchema, productListQuerySchema]) {
		expect(schema.safeParse({ ids: ["p1"] }).success).toBe(false);
		expect(schema.safeParse({ favoriteUserId: "u1" }).success).toBe(false);
		expect(schema.parse({ categories: [] }).categories).toBeUndefined();
	}
});
