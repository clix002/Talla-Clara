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
	await expect(
		page.getByRole("button", { name: "M", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await expect(page.locator('[aria-busy="false"]')).toBeVisible();
	expect(downloads).toHaveLength(0);
	await page.getByRole("link", { name: /Polo azul lavado/ }).press("Enter");
	const media = page.getByRole("region", { name: "Vista del producto" });
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await expect(
		media.getByRole("button", { name: "Prenda", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await expect.poll(() => downloads.length, { timeout: 15000 }).toBe(2);
	await expect(media.locator("canvas")).toHaveCount(0);
	await media.getByRole("button", { name: "En modelo" }).click();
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
	await media.getByRole("button", { name: "En modelo" }).click();
	await expect(media.locator("canvas")).toBeVisible({ timeout: 15000 });
	expect(downloads).toHaveLength(2);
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
	await page.getByRole("button", { name: "En modelo" }).click();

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
	await page.getByRole("button", { name: "En modelo" }).click();

	const media = page.getByRole("region", { name: "Vista del producto" });
	await expect(media.getByRole("alert")).toContainText("WebGL", {
		timeout: 15000,
	});
	await expect(media.getByRole("img")).toHaveCount(1);
	await media.getByRole("button", { name: "Prenda", exact: true }).click();
	await expect(media.getByRole("alert")).toHaveCount(0);
	await expect(
		page.getByRole("heading", { name: "Pantalón de rayas" }),
	).toBeVisible();
});

test("abre el probador con la talla elegida, añade prendas compatibles y cambia de modelo", async ({
	page,
}) => {
	await page.goto("/products/06-upper");
	await page.getByRole("button", { name: "M", exact: true }).click();
	await page.getByRole("link", { name: "Abrir en el probador" }).click();
	await expect(page.getByRole("heading", { name: "Probador" })).toBeVisible();
	const stage = page.getByRole("region", { name: "Maniquí del probador" });
	await expect(stage.locator("canvas")).toBeVisible({ timeout: 15000 });
	await expect(
		page.getByRole("button", { name: /Quitar Polo azul lavado, .*talla M/ }),
	).toBeVisible();
	await page
		.getByRole("button", { name: /Probar Bermuda cargo/ })
		.press("Enter");
	await expect(page.getByText("2 productos en uso")).toBeVisible();
	await page.getByRole("button", { name: /Probar Zapatillas bicolor/ }).click();
	await expect(page.getByText("3 productos en uso")).toBeVisible();
	await page.getByRole("button", { name: /Quitar Bermuda cargo/ }).click();
	await page.getByRole("button", { name: /Probar Jean recto/ }).click();
	await expect(page.getByText("1 producto en uso")).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Probar Polo azul/ }),
	).toBeVisible();
	await expect(stage.locator("canvas")).toBeVisible({ timeout: 15000 });
	await stage.getByRole("button", { name: "Acercar" }).click();
	await stage.getByRole("button", { name: "Alejar" }).click();
});

test("el probador permite buscar en ambas colecciones y mantiene los controles al desplazarse", async ({
	page,
}) => {
	await page.goto("/fitting-room?collection=women");
	await expect(page.getByText("0 productos en uso")).toBeVisible();
	await expect(page.getByRole("button", { name: /^Quitar / })).toHaveCount(0);
	await expect(
		page.getByRole("button", { name: /^(Hombre|Mujer)$/ }),
	).toHaveCount(0);
	await expect(
		page.getByRole("button", { name: /Polo azul lavado/ }),
	).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Botines negros/ }),
	).toBeVisible();
	await page.evaluate(() => window.scrollTo(0, 900));
	await expect(page.getByRole("searchbox")).toBeInViewport();
	await expect(
		page.getByRole("button", { name: "Filtros", exact: true }),
	).toBeInViewport();
	await page.getByRole("button", { name: "Filtros", exact: true }).click();
	const menu = page.getByRole("dialog", { name: "Filtros" });
	await expect(menu).toHaveAttribute("data-slot", "popover-content");
	const clear = menu.getByRole("button", { name: "Limpiar filtros" });
	await expect(clear).toHaveCount(0);
	await menu.getByRole("checkbox", { name: "Polos", exact: true }).click();
	await expect(page).toHaveURL(/categories=/);
	await clear.click();
	await expect(page).not.toHaveURL(/categories=/);
	await expect(clear).toHaveCount(0);
	await expect(
		menu.getByRole("checkbox", { name: "Polos", exact: true }),
	).not.toBeChecked();
	await page.keyboard.press("Escape");
	await expect(menu).toBeHidden();
	await page.getByRole("searchbox").fill("Polo azul");
	await expect(
		page.getByRole("button", { name: /Botines negros/ }),
	).toHaveCount(0);
	await expect(
		page.getByRole("button", { name: /Polo azul lavado/ }),
	).toBeVisible();
	await page.getByRole("button", { name: "Filtros", exact: true }).click();
	await expect(clear).toHaveCount(0);
	await menu.getByRole("checkbox", { name: "Polos", exact: true }).click();
	await clear.click();
	await expect(page).not.toHaveURL(/categories=/);
	await expect(page.getByRole("searchbox")).toHaveValue("Polo azul");
});

test("filtra el probador desde móvil y mantiene su selección al buscar", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/");
	await page.getByRole("link", { name: "Probador", exact: true }).click();
	await page.getByRole("button", { name: /Probar Botines negros/ }).click();
	await expect(
		page.getByRole("button", { name: /Quitar Botines negros/ }),
	).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Polo azul lavado/ }),
	).toBeVisible();
	await page.getByRole("button", { name: "Filtros", exact: true }).click();
	await page.getByRole("checkbox", { name: "Pantalones" }).click();
	await page.getByRole("button", { name: "Ver resultados" }).click();
	await expect(page).toHaveURL(/categories=/);
	await expect(
		page.getByRole("button", { name: /Botines negros/ }),
	).toHaveCount(0);
	await expect(page.getByText("1 producto en uso")).toBeVisible();
	await page.getByRole("searchbox").fill("inexistente");
	await page.getByRole("button", { name: "Limpiar filtros" }).click();
	await expect(
		page.getByRole("button", { name: /Quitar Botines negros/ }),
	).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Probar Polo azul/ }),
	).toBeVisible();
	expect(
		await page.evaluate(() => document.documentElement.scrollWidth),
	).toBeLessThanOrEqual(390);
});

test("muestra el indicador mientras se descarga el maniquí", async ({
	page,
}) => {
	const gate = Promise.withResolvers<void>();
	await page.route(
		base + modelFiles["man-in-t-shirt"].glbKey,
		async (route) => {
			await gate.promise;
			await route.fallback();
		},
	);
	await page.goto("/fitting-room");
	const loader = page.getByRole("status", { name: "Cargando maniquí" });
	try {
		await expect(loader).toBeVisible();
	} finally {
		gate.resolve();
	}
	await expect(page.locator("canvas")).toBeVisible({ timeout: 15000 });
	await expect(loader).toHaveCount(0);
});

test("mantiene la talla al cambiar el color en detalle y probador", async ({
	page,
}) => {
	await page.goto("/products/08-upper");
	await page.getByRole("button", { name: "L", exact: true }).click();
	await page.getByRole("button", { name: "Vino", exact: true }).click();
	await expect(
		page.getByRole("button", { name: "L", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("link", { name: "Abrir en el probador" }).click();
	await expect(
		page.getByRole("button", {
			name: /Quitar Saco con chaleco.*Vino, talla L/,
		}),
	).toBeVisible();
	const colors = page.getByRole("group", { name: /Color de Saco con chaleco/ });
	await colors.getByRole("button", { name: "Camel" }).click();
	await expect(
		page.getByRole("button", {
			name: /Quitar Saco con chaleco.*Camel, talla L/,
		}),
	).toBeVisible();
	await expect(page.getByText("1 producto en uso")).toBeVisible();
});

test("las medidas de ejemplo cambian por talla y se conservan por color", async ({
	page,
}) => {
	const jacket = catalog.find(({ id }) => id === "09-upper");
	if (!jacket) throw new Error("Falta la casaca");
	for (const [color, key] of Object.entries(jacket.imageKeys)) {
		await page.route(base + key, (route) =>
			route.fulfill({
				path: `packages/assets/catalogo/09-upper-${color}.webp`,
			}),
		);
	}
	await page.goto("/products/09-upper");
	const measures = page.getByRole("list", { name: "Medidas de la prenda" });
	await expect(measures).toContainText("Cuello 41 cm");
	await page.getByRole("button", { name: "M", exact: true }).click();
	await expect(measures).toContainText("Cuello 42 cm");
	await expect(measures).toContainText("Ancho de pecho 54 cm");
	await expect(page.getByText("Talla M · Medidas de ejemplo")).toBeVisible();
	await page.getByRole("button", { name: "Vino", exact: true }).click();
	await expect(page.getByAltText("Casaca bomber")).toHaveAttribute(
		"src",
		base + jacket.imageKeys.wine,
	);
	await expect(measures).toContainText("Largo 56 cm");
	const toggle = page.getByRole("switch", { name: "Mostrar medidas" });
	await toggle.press("Space");
	await expect(measures).toHaveCount(0);
	await toggle.press("Space");
	await expect(measures).toBeVisible();
	await page.getByRole("button", { name: "En modelo", exact: true }).click();
	await expect(measures).toBeHidden();
});
