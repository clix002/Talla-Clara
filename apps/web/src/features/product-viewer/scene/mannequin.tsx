import { useFrame, useThree } from "@react-three/fiber";
import { productSlots } from "@talla-clara/shared/schemas/product.schema";
import { useLayoutEffect, useMemo } from "react";
import { AnimationMixer } from "three";
import { idleMotion, type Motion } from "@/features/product-viewer/movements";
import { fabricMaterial } from "@/features/product-viewer/scene/fabric";
import type { Model } from "@/features/product-viewer/scene/load-model";
import type { ProductViewerProps } from "@/features/product-viewer/types";

// Vertical midpoint in body heights, measured from the middle of the model.
const framing = {
	upper: { offset: 0.16, zoom: 1.4 },
	lower: { offset: -0.17, zoom: 1.42 },
	footwear: { offset: -0.4, zoom: 1.95 },
};

interface Props extends ProductViewerProps {
	model: Model;
	motion: Motion;
}
export function Mannequin({
	model,
	product,
	garments,
	fullBody,
	motion,
}: Props) {
	const { scene, mesh, original, gray, animations, center, size } = model;
	const invalidate = useThree((state) => state.invalidate);
	const aspect = useThree(({ size }) => size.width / size.height);
	const { offset, zoom } =
		fullBody || motion !== idleMotion
			? { offset: 0, zoom: 1 }
			: framing[product.slot];
	const scale = Math.min((2 * zoom) / size.y, (2 * aspect * zoom) / size.x);
	const mixer = useMemo(() => new AnimationMixer(scene), [scene]);

	useLayoutEffect(() => {
		const materials = productSlots.map((slot) => {
			const garment = garments.find(
				(item) => item.slot === slot && item.modelId === product.modelId,
			);
			return garment ? fabricMaterial(original, garment) : gray;
		});
		mesh.material = [original, ...materials];
		invalidate();
		return () => {
			mesh.material = original;
			for (const material of materials)
				if (material !== original && material !== gray) material.dispose();
		};
	}, [mesh, original, gray, product.modelId, garments, invalidate]);

	useLayoutEffect(() => {
		const clip = animations.find((clip) => clip.name === motion);
		if (clip) mixer.clipAction(clip).play();
		invalidate();
		return () => {
			mixer.stopAllAction();
			mixer.uncacheRoot(scene);
		};
	}, [animations, motion, mixer, scene, invalidate]);

	useFrame((_, delta) => {
		if (motion !== idleMotion) mixer.update(Math.min(delta, 0.05));
	});
	return (
		<group scale={scale} position-y={-offset * size.y * scale}>
			<group position={center}>
				<primitive object={scene} dispose={null} />
			</group>
		</group>
	);
}
