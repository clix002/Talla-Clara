import { expect, test } from "@playwright/test";
import catalog from "../../packages/assets/catalogo/catalogo.json" with {
	type: "json",
};
import modelFiles from "../../packages/assets/catalogo/models.json" with {
	type: "json",
};

const base = "https://catalog-test.ufs.sh/f/";
const models = new Map(Object.entries(modelFiles));
const files = new Map<string, string>();
for (const [name, { glbKey, zonesKey }] of models) {
	files.set(base + glbKey, `packages/assets/vestidos/${name}.glb`);
	files.set(base + zonesKey, `packages/assets/zonas/${name}.bin`);
}
test.beforeEach(async ({ page }) => {
	await page.route(`${base}*`, (route) => {
		const path = files.get(route.request().url());
		if (!path) return route.abort();
		return route.fulfill({
			path,
			headers: { "Access-Control-Allow-Origin": "*" },
		});
	});
});

test("los 18 productos conservan el personaje y la zona del catálogo", async ({
	request,
}) => {
	expect(catalog).toHaveLength(18);
	for (const { id, model, slot } of catalog) {
		const keys = models.get(model);
		expect(keys).toBeDefined();
		const response = await request.get(`/api/products/${id}`);
		expect(await response.json()).toMatchObject({
			id,
			slot,
			modelId: model,
			model: {
				glbUrl: base + keys?.glbKey,
				zonesUrl: base + keys?.zonesKey,
			},
		});
	}
});

test("abre el polo filtrado, controla el maniquí y conserva talla y filtros al volver", async ({
	page,
}) => {
	const downloads: string[] = [];
	page.on("request", (r) => {
		if (files.has(r.url())) downloads.push(r.url());
	});
	await page.goto("/");
	await page.getByRole("searchbox").fill("polo azul");
	await page.getByRole("button", { name: "M", exact: true }).click();
	expect(downloads).toHaveLength(0);
	await page.getByRole("link", { name: /Polo azul lavado/ }).press("Enter");
	const media = page.getByRole("region", { name: "Vista del producto" });
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await expect(
		media.getByRole("button", { name: "En modelo" }),
	).toHaveAttribute("aria-pressed", "true");
	await expect(media.locator("canvas")).toBeVisible({ timeout: 15000 });
	const stage = media.getByLabel(/Maniquí 3D/);
	await media.getByRole("button", { name: "Vista 3D" }).click();
	await stage.press("ArrowRight");
	await stage.press("+");
	await media.getByRole("button", { name: "Centrar" }).click();
	await expect(
		media.getByRole("button", { name: /Conjunto completo|Solo esta prenda/ }),
	).toHaveCount(0);
	for (const name of ["Caminar", "Correr", "En reposo"]) {
		const control = media.getByRole("button", { name });
		await control.click();
		await expect(control).toHaveAttribute("aria-pressed", "true");
	}
	expect(downloads).toHaveLength(2);
	expect(
		downloads.every((url) => files.get(url)?.includes("teen-character")),
	).toBe(true);
	await media
		.getByRole("button", { name: "Prenda", exact: true })
		.press("Enter");
	await expect(media.locator("canvas")).toHaveCount(0);
	await expect(
		media.getByRole("button", { name: "Prenda", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await expect(
		page.getByRole("button", { name: "M", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("button", { name: "Volver a productos" }).click();
	await expect(page.getByRole("searchbox")).toHaveValue("polo azul");
});

test("permite reintentar si falla el mapa de zonas", async ({ page }) => {
	await page.route(
		base + modelFiles.man.zonesKey,
		(route) => route.fulfill({ status: 503 }),
		{
			times: 1,
		},
	);
	await page.goto("/products/09-upper");

	await page.getByRole("button", { name: "Reintentar" }).click();
	await expect(page.locator("canvas")).toBeVisible({ timeout: 15000 });
});

test("mantiene disponible la foto y permite volver si falla WebGL", async ({
	page,
}) => {
	await page.addInitScript(() => {
		const canvas = HTMLCanvasElement.prototype;
		const original = canvas.getContext;
		Object.defineProperty(canvas, "getContext", {
			value: function (
				this: HTMLCanvasElement,
				kind: string,
				...args: unknown[]
			) {
				if (kind.startsWith("webgl")) return null;
				return Reflect.apply(original, this, [kind, ...args]);
			},
		});
	});
	await page.goto("/products/08-lower");

	const media = page.getByRole("region", { name: "Vista del producto" });
	await expect(media.getByRole("alert")).toContainText("WebGL", {
		timeout: 15000,
	});
	await expect(media.getByRole("img")).toHaveCount(1);
	await media.getByRole("button", { name: "Prenda", exact: true }).click();
	await expect(media.getByRole("alert")).toHaveCount(0);
	await expect(
		page.getByRole("heading", { name: "Pantalón azul de rayas" }),
	).toBeVisible();
});
