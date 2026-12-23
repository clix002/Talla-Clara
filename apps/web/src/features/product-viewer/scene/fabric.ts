import { Color, type MeshStandardMaterial } from "three";
import { trouserMaterial } from "@/features/product-viewer/scene/trouser-material";
import type { Garment } from "@/features/product-viewer/types";

// Only these fabrics have masks. The inventory swatch can differ from the texture.
const fabrics = new Map([
	[
		"business-woman",
		{
			original: "gray",
			reference: "#303034",
			mask: "1.0 - smoothstep(0.11, 0.24, max(base.r,max(base.g,base.b)))",
		},
	],
	[
		"businessman",
		{
			original: "navy",
			reference: "#0b303d",
			mask: "smoothstep(0.0,0.008,base.b-base.r)*(1.0-smoothstep(0.12,0.25,base.b))",
		},
	],
	[
		"man",
		{
			original: "olive",
			reference: "#595437",
			mask: "smoothstep(0.0,0.019,base.g-base.b)*(1.0-smoothstep(0.16,0.26,base.r))",
		},
	],
]);

export function fabricMaterial(
	original: MeshStandardMaterial,
	{ modelId, slot, color }: Garment,
) {
	const fabric = fabrics.get(modelId);
	if (slot === "lower" && !fabric) return trouserMaterial(original, modelId);
	if (
		!fabric ||
		slot === "footwear" ||
		(modelId === "man" && slot !== "upper") ||
		color.id === fabric.original
	)
		return original;
	const material = original.clone();
	const { r, g, b } = new Color(fabric.reference);
	const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
	material.customProgramCacheKey = () => modelId;
	material.onBeforeCompile = (shader) => {
		shader.uniforms.tint = { value: new Color(color.hex) };
		shader.fragmentShader =
			"uniform vec3 tint;\n" +
			shader.fragmentShader.replace(
				"#include <map_fragment>",
				`
 #include <map_fragment>
 vec3 base=diffuseColor.rgb;
 float maskWeight=${fabric.mask};
 float lightness=dot(base,vec3(0.2126,0.7152,0.0722))/${luminance};
 diffuseColor.rgb=mix(base,tint*min(lightness,3.5),maskWeight);
 `,
			);
	};
	return material;
}
