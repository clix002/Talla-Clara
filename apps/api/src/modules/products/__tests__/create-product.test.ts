import { createProductSchema } from "@talla-clara/shared/schemas/product-create.schema";
import { expect, it } from "vitest";

const product = {
	id: "polo",
	name: "Polo",
	description: "",
	categoryId: "shirts",
	modelId: "a",
	slot: "upper",
};
const variant = {
	colorId: "red",
	sizeId: "s",
	priceCents: 0,
	currency: "PEN",
	stock: 0,
};

it("requires at least one variant with a price and currency", () => {
	expect(createProductSchema.safeParse(product).success).toBe(false);
	expect(
		createProductSchema.safeParse({ ...product, variants: [] }).success,
	).toBe(false);
	for (const field of ["currency", "priceCents"]) {
		expect(
			createProductSchema.safeParse({
				...product,
				variants: [{ ...variant, [field]: null }],
			}).success,
		).toBe(false);
	}
	expect(
		createProductSchema.safeParse({ ...product, variants: [variant] }).success,
	).toBe(true);
});
