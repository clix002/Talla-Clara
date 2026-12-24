import { expect, it } from "vitest";
import { formatPrice, fromCents, toCents } from "@/utils/money";

it("formats whole soles and preserves cents", () => {
	expect(formatPrice(16900)).toMatch(/^S\/\s169$/);
	expect(formatPrice(1299, "PEN")).toMatch(/^S\/\s12\.99$/);
	expect(formatPrice(1299, "USD")).not.toEqual(formatPrice(1299));
});

it("converts prices between the slider and the API", () => {
	expect(fromCents(1299)).toBe(12.99);
	expect(toCents(19.99)).toBe(1999);
	expect(toCents(0)).toBe(0);
});
