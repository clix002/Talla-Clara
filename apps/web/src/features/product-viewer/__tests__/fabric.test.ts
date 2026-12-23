import { MeshStandardMaterial } from "three";
import { expect, it } from "vitest";
import { fabricMaterial } from "@/features/product-viewer/scene/fabric";

const color = { id: "navy", name: "Azul marino", hex: "#0e183c" };

it("aísla la corrección de cada pantalón sin cambiar el material del resto del modelo", () => {
	const original = new MeshStandardMaterial();
	const keys = new Set<string>();
	for (const modelId of ["woman", "teen-character"]) {
		const lower = fabricMaterial(original, { modelId, slot: "lower", color });
		expect(lower).not.toBe(original);
		keys.add(lower.customProgramCacheKey());
		for (const slot of ["upper", "footwear"] as const) {
			expect(fabricMaterial(original, { modelId, slot, color })).toBe(original);
		}
		lower.dispose();
	}
	expect(keys.size).toBe(2);
	expect(
		fabricMaterial(original, {
			modelId: "man-in-t-shirt",
			slot: "lower",
			color,
		}),
	).toBe(original);
	original.dispose();
});
