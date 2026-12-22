import type { OrbitControls } from "@react-three/drei";
import { type ComponentRef, useRef } from "react";

export function useCameraControls() {
	const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
	function moveCamera(key: string) {
		const orbit = controls.current;
		if (!orbit) return false;
		switch (key) {
			case "ArrowLeft":
			case "ArrowRight":
				orbit.setAzimuthalAngle(
					orbit.getAzimuthalAngle() + (key === "ArrowLeft" ? -0.25 : 0.25),
				);
				break;
			case "+":
			case "=":
			case "-":
				orbit.object.position
					.sub(orbit.target)
					.multiplyScalar(key === "-" ? 1.2 : 1 / 1.2)
					.add(orbit.target);
				break;
			case "Home":
				orbit.reset();
				break;
			default:
				return false;
		}
		orbit.update();
		return true;
	}
	return { controls, moveCamera };
}
