import { expect, it } from "vitest";
import { getSizeGroups } from "@/features/filters/model/size-groups";

const options = {
	categories: [
		{ id: "shirts", name: "Polos", count: 2, footwear: false },
		{ id: "boots", name: "Botines", count: 1, footwear: true },
	],
	sizes: [
		{ id: "m", system: "alpha", label: "M" },
		{ id: "s", system: "alpha", label: "S" },
		{ id: "eu40", system: "EU", label: "40" },
		{ id: "eu38", system: "EU", label: "38" },
	],
};

it("ordena tallas de ropa por defecto y combina sistemas al seleccionar ambas categorías", () => {
	const initial = getSizeGroups(options, {});
	expect(initial).toHaveLength(1);
	expect(initial[0].sizes.map((size) => size.label)).toEqual(["S", "M"]);
	const mixed = getSizeGroups(options, { categories: ["shirts", "boots"] });
	expect(mixed.map((group) => group.system)).toEqual(["alpha", "EU"]);
	expect(mixed[1].sizes.map((size) => size.label)).toEqual(["38", "40"]);
});
it("mantiene visibles las tallas seleccionadas hasta que se quiten", () => {
	const categories = ["boots"];
	expect(
		getSizeGroups(options, { categories }).map((group) => group.system),
	).toEqual(["EU"]);
	expect(getSizeGroups(options, { categories, sizes: ["s"] })).toHaveLength(2);
	expect(getSizeGroups(options, { sizes: ["eu38"] })).toHaveLength(2);
});

it("omite los grupos sin tallas aunque su categoría esté seleccionada", () => {
	const onlyClothing = { ...options, sizes: options.sizes.slice(0, 2) };
	expect(getSizeGroups(onlyClothing, { categories: ["boots"] })).toEqual([]);
});
