import { afterEach, expect, it, vi } from "vitest";
import { productAssetUrl } from "@/modules/products/presentation/asset-url";

afterEach(() => {
	vi.unstubAllEnvs();
});

it("construye la URL pública con la clave del producto", () => {
	vi.stubEnv("UPLOADTHING_APP_ID", "catalogo");
	expect(productAssetUrl("abc_123-4.webp")).toBe(
		"https://catalogo.ufs.sh/f/abc_123-4.webp",
	);
});

it.each([null, "", "../otro", "https://otro.com/a"])(
	"omite claves ausentes o inválidas como %s",
	(key) => {
		expect(productAssetUrl(key)).toBeNull();
	},
);

it("rechaza un dominio en lugar del ID de la app", () => {
	vi.stubEnv("UPLOADTHING_APP_ID", "otro.com/");
	expect(() => productAssetUrl("abc")).toThrow();
});
