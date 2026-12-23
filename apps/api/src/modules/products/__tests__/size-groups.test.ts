import { expect, it } from "vitest";
import { getSizeGroups } from "@/modules/products/application/size-groups";

it("ordena cada sistema y conserva las tallas recibidas", () => {
	const groups = getSizeGroups([
		{ id: "40", label: "40", system: "EU" },
		{ id: "m", label: "M", system: "alpha" },
		{ id: "38", label: "38", system: "EU" },
		{ id: "s", label: "S", system: "alpha" },
	]);
	expect(groups.map((group) => group.sizes.map((size) => size.label))).toEqual([
		["S", "M"],
		["38", "40"],
	]);
});
it("omite los grupos sin opciones", () => {
	expect(getSizeGroups([])).toEqual([]);
});
