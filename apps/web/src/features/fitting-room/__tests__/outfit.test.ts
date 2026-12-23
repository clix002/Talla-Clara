import { expect, it } from "vitest";
import {
	type FittingItem,
	toggleGarment,
} from "@/features/fitting-room/outfit";

const shirt: FittingItem = {
	id: "shirt",
	modelId: "model-a",
	slot: "upper",
	priceCents: 9000,
	currency: "PEN",
	color: { id: "blue", name: "Azul", hex: "#0000ff" },
	size: { id: "m", label: "M", system: "alpha" },
};

it("al quitar la última prenda conserva el modelo y deja sus zonas en gris", () => {
	const outfit = toggleGarment(undefined, shirt);
	expect(toggleGarment(outfit, shirt)).toEqual({ anchor: shirt, items: [] });
});

it("sustituye la prenda de la misma zona y nunca mezcla maniquíes", () => {
	const outfit = toggleGarment(undefined, shirt);
	const jacket = { ...shirt, id: "jacket" };
	const next = toggleGarment(outfit, jacket);
	expect(next.items).toEqual([jacket]);
	const shoes = {
		...shirt,
		id: "shoes",
		modelId: "model-b",
		slot: "footwear",
	} as const;
	expect(toggleGarment(next, shoes)).toEqual({ anchor: shoes, items: [shoes] });
});
