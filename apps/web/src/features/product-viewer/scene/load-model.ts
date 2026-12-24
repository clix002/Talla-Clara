import type { ProductDetail } from "@talla-clara/shared/schemas/product-detail.schema";
import {
	Box3,
	type Group,
	Mesh,
	MeshStandardMaterial,
	SkinnedMesh,
	Texture,
	Vector3,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { downloadModel } from "@/features/product-viewer/api/download-model";
import { groupTriangles } from "@/features/product-viewer/scene/zones";

function disposeScene(scene: Group) {
	scene.traverse((node) => {
		if (!(node instanceof Mesh)) return;
		node.geometry.dispose();
		if (node instanceof SkinnedMesh) node.skeleton.dispose();
		for (const material of [node.material].flat()) {
			for (const texture of Object.values(material)) {
				if (texture instanceof Texture) {
					texture.source.data?.close?.();
					texture.dispose();
				}
			}
			material.dispose();
		}
	});
}

export async function loadModel(
	model: ProductDetail["model"],
	signal: AbortSignal,
) {
	const { data, zones } = await downloadModel(model, signal);
	signal.throwIfAborted();
	const { scene, animations } = await new GLTFLoader().parseAsync(data, "");
	try {
		signal.throwIfAborted();
		const mesh = scene.getObjectByProperty("isSkinnedMesh", true);
		if (
			!(mesh instanceof SkinnedMesh) ||
			!(mesh.material instanceof MeshStandardMaterial)
		)
			throw new Error("Modelo incompatible");
		groupTriangles(mesh.geometry, new Uint8Array(zones));
		scene.updateMatrixWorld(true);
		const bounds = new Box3().setFromObject(scene, true);
		const center = bounds.getCenter(new Vector3()).negate();
		const size = bounds.getSize(new Vector3());
		const original = mesh.material;
		const gray = new MeshStandardMaterial({
			color: 0xa4a4a7,
			normalMap: original.normalMap,
			normalScale: original.normalScale,
			roughness: 0.88,
			side: original.side,
		});
		return {
			scene,
			animations,
			mesh,
			original,
			gray,
			center,
			size,
			dispose() {
				mesh.material = original;
				gray.dispose();
				disposeScene(scene);
			},
		};
	} catch (error) {
		disposeScene(scene);
		throw error;
	}
}
export type Model = Awaited<ReturnType<typeof loadModel>>;
