import { BufferGeometry } from "three";
import { expect, it } from "vitest";
import { groupTriangles } from "@/features/product-viewer/scene/zones";

it("agrupa piel, parte superior, inferior y calzado sin invertir triángulos", () => {
	const geometry = new BufferGeometry();
	geometry.setIndex([9, 10, 11, 0, 1, 2, 6, 7, 8, 3, 4, 5, 12, 13, 14]);
	groupTriangles(geometry, new Uint8Array([0b01_10_00_11, 3]));
	expect(geometry.index?.array).toEqual(
		Uint32Array.from({ length: 15 }, (_, i) => i),
	);
	expect(
		geometry.groups.map(({ start, count, materialIndex }) => [
			start,
			count,
			materialIndex,
		]),
	).toEqual([
		[0, 3, 0],
		[3, 3, 1],
		[6, 3, 2],
		[9, 6, 3],
	]);
});
it("rechaza mapas incompletos o sin alguna zona", () => {
	const geometry = new BufferGeometry();
	geometry.setIndex([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
	expect(() => groupTriangles(geometry, new Uint8Array())).toThrow(
		"incompatible",
	);
	expect(() => groupTriangles(geometry, new Uint8Array([0]))).toThrow(
		"Faltan zonas",
	);
});
