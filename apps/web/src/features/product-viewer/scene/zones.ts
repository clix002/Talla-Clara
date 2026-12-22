import { BufferAttribute, type BufferGeometry } from "three";

// Each byte packs four triangle labels, starting with the two least significant bits.
export function groupTriangles(geometry: BufferGeometry, bytes: Uint8Array) {
	const index = geometry.getIndex();
	if (
		!index ||
		index.count % 3 !== 0 ||
		Math.ceil(index.count / 12) !== bytes.length
	)
		throw new Error("Mapa de zonas incompatible");

	const triangles = index.count / 3;
	const zone = (t: number) => (bytes[t >> 2] >> ((t % 4) * 2)) & 3;
	const counts = [0, 0, 0, 0];
	for (let t = 0; t < triangles; t++) counts[zone(t)] += 3;
	if (counts.includes(0)) throw new Error("Faltan zonas del maniquí");

	geometry.clearGroups();
	const offsets: number[] = [];
	let start = 0;
	for (const [id, count] of counts.entries()) {
		geometry.addGroup(start, count, id);
		offsets.push(start);
		start += count;
	}
	const sorted = new Uint32Array(index.count);
	for (let t = 0; t < triangles; t++) {
		const id = zone(t);
		const offset = offsets[id];
		for (let i = 0; i < 3; i++) sorted[offset + i] = index.array[t * 3 + i];
		offsets[id] += 3;
	}
	geometry.setIndex(new BufferAttribute(sorted, 1));
}
