import { productListQuerySchema } from "@talla-clara/shared/schemas/product-filters.schema";
import { drizzle } from "drizzle-orm/node-postgres";
import { expect, it } from "vitest";
import { relations } from "@/db/relations";
import { productFilters } from "@/modules/products/infrastructure/filters";

const db = drizzle.mock({ relations });

it("ignores empty selections and blank search terms", () => {
	const { where } = productFilters(
		productListQuerySchema.parse({
			search: "  ",
			colors: [],
			categories: [],
			sizes: [],
		}),
	);
	const query = db.query.products.findMany({ where }).toSQL();
	expect(query.sql.match(/exists/gi)).toHaveLength(1);
	expect(query.sql).toContain('"product_id"');
	expect(query.params).toEqual([]);
});

it("matches colors and sizes within a single variant", () => {
	const { where } = productFilters({
		colors: ["red", "black"],
		sizes: ["m"],
	});

	const { sql, params } = db.query.products.findMany({ where }).toSQL();
	expect(sql.match(/exists/gi)).toHaveLength(1);
	expect(sql).toContain('"product_id"');
	expect(params).toEqual(["red", "black", "m"]);
});

it("combines product and model filters and escapes search wildcards", () => {
	const { where } = productFilters(
		productListQuerySchema.parse({
			search: " 50%_ ",
			categories: ["shirts"],
			collection: "men",
		}),
	);

	const { sql, params } = db.query.products.findMany({ where }).toSQL();
	expect(sql).toContain('"model_id"');
	expect(params).toEqual(["%50\\%\\_%", "shirts", "men"]);
});

it("applies both price bounds to the same variant as color and size", () => {
	const { where } = productFilters({
		colors: ["red"],
		sizes: ["m"],
		minPriceCents: 0,
		maxPriceCents: 5000,
	});

	const { sql, params } = db.query.products.findMany({ where }).toSQL();
	expect(sql.match(/exists/gi)).toHaveLength(1);
	expect(sql).toContain('"price_cents" >=');
	expect(sql).toContain('"price_cents" <=');
	expect(params).toEqual(["red", "m", 0, 5000]);
});

it("rejects inverted price ranges", () => {
	expect(() =>
		productListQuerySchema.parse({ minPriceCents: 500, maxPriceCents: 400 }),
	).toThrow();
});

it.each([
	[{ minPriceCents: 0 }, [0]],
	[{ maxPriceCents: 0 }, [0]],
	[{ minPriceCents: 500, maxPriceCents: 500 }, [500, 500]],
] as const)("preserves valid price bounds %o", (input, expected) => {
	const { where } = productFilters(input);
	expect(db.query.products.findMany({ where }).toSQL().params).toEqual(
		expected,
	);
});
