import { expect, test } from "@playwright/test";

test("consulta las variantes reales y excluye productos sin variantes", async ({
	request,
}) => {
	const response = await request.get("/api/products/1");
	expect(response.status()).toBe(200);
	const product = await response.json();
	expect(product).toMatchObject({
		id: "1",
		modelId: "a",
		slot: "upper",
		imageUrl: "https://catalog-test.ufs.sh/f/polo.webp",
		variants: [
			{ color: { id: "black" }, size: { id: "s" }, stock: 1, priceCents: 1000 },
			{ color: { id: "red" }, size: { id: "m" }, stock: 2, priceCents: 2000 },
			{ color: { id: "red" }, size: { id: "s" }, stock: 3, priceCents: 2500 },
		],
	});
	expect(product).not.toHaveProperty("imageKey");
	expect(product).not.toHaveProperty("categoryId");
	expect(product.description).toEqual(expect.any(String));
	expect(product.isFavorite).toBe(false);
	expect(Object.keys(product.variants[0]).sort()).toEqual([
		"color",
		"currency",
		"id",
		"priceCents",
		"size",
		"stock",
	]);
	expect((await request.get("/api/products/0")).status()).toBe(404);
});

test("cambia color, talla, stock y precio sin volver a pedir el detalle", async ({
	page,
}) => {
	let requests = 0;
	page.on("request", (request) => {
		if (request.url().endsWith("/api/products/1")) requests++;
	});
	await page.goto("/products/1");
	const medium = page.getByRole("button", { name: "M", exact: true });
	await expect(
		page.getByRole("heading", { name: "Prueba 100%" }),
	).toBeVisible();
	await expect(medium).toHaveCount(0);
	await page.getByRole("button", { name: "Rojo" }).click();
	await expect(page.getByText("Disponible · 3 unidades")).toBeVisible();
	await medium.click();
	await expect(page.getByText("S/ 20", { exact: true })).toBeVisible();
	await expect(page.getByText("Disponible · 2 unidades")).toBeVisible();
	await page.getByRole("button", { name: "Negro" }).click();
	await expect(medium).toHaveCount(0);
	await expect(
		page.getByText("Disponible · 1 unidad", { exact: true }),
	).toBeVisible();
	expect(requests).toBe(1);
});

test("abre con teclado la talla filtrada y regresa al listado", async ({
	page,
}) => {
	await page.goto("/");
	await page.getByRole("searchbox").fill("polo gris");
	await page.getByRole("button", { name: "M", exact: true }).click();
	const card = page.getByRole("link", { name: /Polo gris jaspeado/ });
	await expect(card).toBeVisible();
	await expect(page).toHaveURL(/sizes=/);
	const url = page.url();
	await card.press("Enter");
	await expect(
		page.getByRole("heading", { name: "Polo gris jaspeado" }),
	).toBeVisible();
	await expect(
		page.getByRole("button", { name: "M", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("button", { name: "Volver a productos" }).click();
	await expect(page).toHaveURL(url);
	await expect(card).toBeVisible();
});

test("restaura el desplazamiento al volver de la segunda página", async ({
	page,
}) => {
	await page.goto("/");
	const cards = page.locator('[data-slot="card"]');
	await expect(cards).toHaveCount(12);
	await page.getByRole("button", { name: "Siguiente" }).click();
	await expect(page).toHaveURL(/page=2/);
	await expect(cards).toHaveCount(8);
	await cards.last().scrollIntoViewIfNeeded();
	await page.waitForFunction(() => window.scrollY > 0);
	const y = await page.evaluate(() => window.scrollY);
	await cards.last().click();
	await expect(page.getByRole("heading")).toBeVisible();
	await page.goBack();
	await expect(page).toHaveURL(/page=2/);
	await expect(cards).toHaveCount(8);
	await expect
		.poll(() => page.evaluate(() => window.scrollY))
		.toBeCloseTo(y, 0);
});

test("ofrece volver desde un enlace inexistente", async ({ page }) => {
	await page.goto("/products/missing");
	await expect(
		page.getByRole("heading", { name: "Producto no encontrado" }),
	).toBeVisible();
	await page.getByRole("link", { name: "Volver a productos" }).click();
	await expect(page.getByRole("searchbox")).toBeVisible();
});

test("reintenta el detalle de calzado en móvil y muestra una variante agotada", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.route(
		"**/api/products/05-footwear",
		(route) => route.fulfill({ status: 500, json: { error: "Error" } }),
		{ times: 2 },
	);
	await page.goto("/products/05-footwear");
	await expect(page.getByRole("alert")).toBeVisible();
	await page.route("**/api/products/05-footwear", async (route) => {
		const response = await route.fetch();
		const product = await response.json();
		product.variants[0].stock = 0;
		await route.fulfill({ response, json: product });
	});
	await page.getByRole("button", { name: "Reintentar" }).click();
	await expect(page.getByRole("group", { name: "Talla (EU)" })).toBeVisible();
	await expect(page.getByText("Agotado")).toBeVisible();
	expect(
		await page.evaluate(() => document.documentElement.scrollWidth),
	).toBeLessThanOrEqual(390);
});

test("cada talla de los ternos y la bomber tiene cinco colores únicos", async ({
	request,
}) => {
	for (const [id, original, count] of [
		["07-upper", "gray", 3],
		["07-lower", "gray", 3],
		["08-upper", "navy", 4],
		["08-lower", "navy", 4],
		["09-upper", "olive", 4],
	] as const) {
		const response = await request.get(`/api/products/${id}`);
		const { variants, images } = await response.json();
		expect(new Set(Object.values(images)).size).toBe(5);
		expect(variants).toHaveLength(count * 5);
		expect(variants[0].color.id).toBe(original);
		const bySize = new Map<string, Set<string>>();
		for (const variant of variants) {
			expect(images[variant.color.id]).toMatch(/^https:/);
			const colors = bySize.get(variant.size.id) ?? new Set<string>();
			colors.add(variant.color.id);
			bySize.set(variant.size.id, colors);
		}
		expect(bySize.size).toBe(count);
		for (const colors of bySize.values())
			expect(colors).toEqual(
				new Set([
					"black",
					"navy",
					"wine",
					"camel",
					original === "olive" ? "olive" : "gray",
				]),
			);
	}
});
