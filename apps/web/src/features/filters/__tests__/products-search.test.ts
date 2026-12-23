import {
	productListQuerySchema,
	productsSearchSchema,
} from "@talla-clara/shared/schemas/product-filters.schema";
import { expect, it } from "vitest";

it("ignora ids en la URL sin perder filtros ni espacios al escribir", () => {
	const filters = { search: "polo ", categories: ["shirts"] };
	expect(productsSearchSchema.parse({ ...filters, ids: ["p1"] })).toEqual(
		filters,
	);
});

it("acepta ids y recorta la búsqueda en la API", () => {
	expect(
		productListQuerySchema.parse({ ids: "p1", search: "polo " }),
	).toMatchObject({
		ids: ["p1"],
		search: "polo",
	});
});
