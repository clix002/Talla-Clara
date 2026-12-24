import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { ModelLoader } from "@/features/product-viewer/components/model-loader";
import { ViewerControls } from "@/features/product-viewer/components/viewer-controls";
import { useCameraControls } from "@/features/product-viewer/hooks/use-camera-controls";
import { useModel } from "@/features/product-viewer/hooks/use-model";
import { idleMotion, type Motion } from "@/features/product-viewer/movements";
import { Mannequin } from "@/features/product-viewer/scene/mannequin";
import type { ProductViewerProps } from "@/features/product-viewer/types";

export default function Viewer({
	product,
	garments,
	fullBody = false,
	active = true,
}: ProductViewerProps) {
	const model = useModel(product.model);
	const [motion, setMotion] = useState<Motion>(idleMotion);
	const { controls, moveCamera } = useCameraControls();
	if (!active) return null;

	return (
		<>
			<div className="relative size-full overflow-hidden bg-[radial-gradient(ellipse_at_center,#eeeef4,#cccedb)]">
				{!model ? (
					<ModelLoader />
				) : (
					<Canvas
						aria-label="Maniquí 3D. Usa las flechas para girar, más y menos para acercar o alejar e Inicio para centrar."
						className="focus-visible:outline-offset-[-4px]"
						tabIndex={0}
						onKeyDown={(event) => {
							if (moveCamera(event.key)) event.preventDefault();
						}}
						camera={{ position: [0, 0, 4.3], fov: 30 }}
						dpr={[1, 1.6]}
						flat
						frameloop={motion === idleMotion ? "demand" : "always"}
						fallback={<p>WebGL no está disponible en este navegador.</p>}
					>
						<hemisphereLight args={[0xffffff, 0xdad9eb, 1.85]} />
						<directionalLight
							color={0xfff6eb}
							intensity={2}
							position={[3, 5, 4]}
						/>
						<directionalLight
							color={0xe6edff}
							intensity={1.5}
							position={[-3, 3, -3]}
						/>
						<Mannequin
							fullBody={fullBody}
							model={model}
							motion={motion}
							product={product}
							garments={garments}
						/>
						<OrbitControls
							ref={controls}
							minDistance={1.2}
							maxDistance={5.5}
							minPolarAngle={0.45}
							maxPolarAngle={Math.PI - 0.45}
							enableDamping={false}
						/>
					</Canvas>
				)}
			</div>
			{model && (
				<ViewerControls
					showZoom={fullBody}
					motion={motion}
					onMotion={setMotion}
					onCamera={moveCamera}
				/>
			)}
		</>
	);
}
