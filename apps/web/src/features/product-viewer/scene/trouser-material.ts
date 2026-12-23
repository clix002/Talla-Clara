import { Color, type MeshStandardMaterial } from "three";

// The baked textures extend past the hems, even on correctly grouped triangles.
// Use rest-pose coordinates so the correction follows the animated fabric.
const corrections = new Map([
	[
		"woman",
		{
			fabric: "#0e183c",
			mask: `
				bool button = restPosition.y > 1.0 && restPosition.z > 0.0 && abs(restPosition.x) < 0.032;
				float spill = button ? 0.0 : smoothstep(-0.018, 0.0, base.r - base.b);
			`,
		},
	],
	[
		"teen-character",
		{
			fabric: "#c4bab1",
			mask: `
				float spill = restPosition.y > 0.79 ? smoothstep(0.0, 0.05, base.b - base.r) : 0.0;
			`,
		},
	],
]);

export function trouserMaterial(
	original: MeshStandardMaterial,
	modelId: string,
) {
	const correction = corrections.get(modelId);
	if (!correction) return original;

	const material = original.clone();
	material.customProgramCacheKey = () => `trousers-${modelId}`;
	material.onBeforeCompile = (shader) => {
		shader.uniforms.fabricColor = { value: new Color(correction.fabric) };
		shader.vertexShader = `varying vec3 restPosition;
			${shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nrestPosition = position;")}`;
		shader.fragmentShader = `varying vec3 restPosition;
			uniform vec3 fabricColor;
			${shader.fragmentShader.replace(
				"#include <map_fragment>",
				`#include <map_fragment>
				vec3 base = diffuseColor.rgb;
				${correction.mask}
				diffuseColor.rgb = mix(base, fabricColor, spill);`,
			)}`;
	};
	return material;
}
