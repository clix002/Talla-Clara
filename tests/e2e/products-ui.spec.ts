import { expect, test } from "@playwright/test";

test("conserva filtros múltiples en la URL y permite limpiarlos", async ({
	page,
}) => {
	await page.goto("/");
	const grid = page.getByRole("region", { name: "Productos", exact: true });
	await expect(grid.locator('[data-slot="card"]')).toHaveCount(12);
	await page.getByRole("checkbox", { name: "Casacas" }).click();
	await page.getByRole("checkbox", { name: "Polos" }).click();
	await expect(grid.locator("img")).toHaveCount(3);
	await page.getByRole("button", { name: "Verde oliva", exact: true }).click();
	await expect(grid.locator("img")).toHaveCount(1);
	await page.reload();
	await expect(page.getByRole("checkbox", { name: "Polos" })).toBeChecked();
	await expect(grid.locator("img")).toHaveCount(1);
	await page.goBack();
	await expect(grid.locator("img")).toHaveCount(3);
	await page.getByRole("checkbox", { name: "Polos" }).uncheck();
	await page.getByRole("checkbox", { name: "Casacas" }).uncheck();
	await expect(grid.locator('[data-slot="card"]')).toHaveCount(12);
});

test("carga la página siguiente al hacer scroll y permite abrir las tarjetas", async ({
	page,
}) => {
	let release = () => {};
	const delayed = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route("**/api/products?page=2", async (route) => {
		await delayed;
		await route.continue();
	});
	await page.goto("/");
	const grid = page.getByRole("region", { name: "Productos", exact: true });
	await expect(grid.locator('[data-slot="card"]')).toHaveCount(12);
	await expect(
		page.getByRole("button", { name: "Cargar más productos" }),
	).toHaveCount(0);
	const loader = page
		.getByRole("status")
		.filter({ hasText: "Cargando más productos" });
	await expect(loader).toHaveCount(0);
	await page.keyboard.press("End");
	try {
		await expect(loader).toBeVisible();
		await expect(grid.locator('[data-slot="card"]')).toHaveCount(12);
	} finally {
		release();
	}
	await expect(loader).toHaveCount(0);
	await expect(grid.locator('[data-slot="card"]')).toHaveCount(20);
	await expect(grid.locator("img")).toHaveCount(19);
	await expect(
		page.getByRole("button", { name: "Cargar más productos" }),
	).toHaveCount(0);
	await expect(grid.getByRole("link")).toHaveCount(20);
	await expect(grid.getByText("Marrón", { exact: true })).toHaveCount(0);
	await expect(page.getByRole("combobox")).toHaveCount(0);
	await expect(
		page.getByText(/Favoritos|Mis medidas|20 productos/),
	).toHaveCount(0);
	await expect(page.getByRole("heading", { name: "Productos" })).toHaveCount(0);
	const url = page.url();
	await grid.getByText("Polo gris jaspeado").click();
	await expect(page).toHaveURL(/\/products\/05-upper$/);
	await page.goBack();
	await expect(page).toHaveURL(url);
	await expect(grid.getByRole("link")).toHaveCount(20);
	const clear = page.getByRole("button", { name: "Limpiar filtros" });
	await expect(clear).toHaveCount(0);
	await page.getByRole("searchbox").fill("polo azul");
	await expect(grid.locator('[data-slot="card"]')).toHaveCount(1);
	await expect(clear).toHaveCount(0);
	await page.getByRole("checkbox", { name: "Polos" }).click();
	await expect(clear).toHaveCount(0);
	const nav = page.getByRole("navigation", { name: "Principal" });
	await expect(nav.getByRole("link", { name: "Productos" })).toHaveAttribute(
		"aria-current",
		"page",
	);
	await expect(nav.getByRole("link", { name: "Probador" })).toHaveAttribute(
		"href",
		"/fitting-room",
	);
	await expect(
		page.getByRole("heading", { name: "Filtros", exact: true }),
	).toHaveCount(0);
	await page.getByRole("checkbox", { name: "Polos" }).uncheck();
	await expect(clear).toHaveCount(0);
	await expect(page.getByRole("searchbox")).toHaveValue("polo azul");
});
test("filtra por talla de zapatillas desde el panel móvil", async ({
	page,
}) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/");
	await page.getByRole("button", { name: "Filtros", exact: true }).click();
	const panel = page.getByRole("dialog");
	await panel.getByRole("checkbox", { name: "Zapatillas" }).click();
	await panel.getByRole("button", { name: "36", exact: true }).click();
	await panel.getByRole("button", { name: "Ver resultados" }).click();
	await expect(page.getByText("Zapatillas urbanas")).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
		390,
	);
});

test("ajusta el precio por teclado y restablece la lista de productos", async ({
	page,
}) => {
	await page.goto("/");
	await page.getByRole("slider", { name: "Precio máximo" }).press("Home");
	await expect(
		page.getByText("No hay productos para esta selección"),
	).toBeVisible();
	await page.getByRole("button", { name: "Ver todos los productos" }).click();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(12);
});
test("permite reintentar al fallar la API", async ({ page }) => {
	await page.route("**/api/products?*", (route) =>
		route.fulfill({ status: 500, json: { error: "error" } }),
	);
	await page.goto("/");
	await expect(page.getByRole("alert")).toContainText("No se pudieron cargar");
	await page.unroute("**/api/products?*");
	await page.getByRole("button", { name: "Reintentar" }).click();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(12);
});

test("comparte categorías y talla y recupera los filtros anteriores con Atrás", async ({
	page,
	context,
}) => {
	await page.goto("/");
	const initial = page.url();
	await page.getByRole("checkbox", { name: "Polos" }).click();
	await page.getByRole("button", { name: "XL", exact: true }).click();
	const polo = page.getByText("Polo gris jaspeado");
	await expect(polo).toBeVisible();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(1);
	const shared = await context.newPage();
	await shared.goto(page.url());
	await expect(shared.getByRole("checkbox", { name: "Polos" })).toBeChecked();
	await expect(
		shared.getByRole("button", { name: "XL", exact: true }),
	).toHaveAttribute("aria-pressed", "true");
	await expect(shared.locator('[data-slot="card"]')).toHaveCount(1);
	await shared.close();
	await page.goBack();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(2);
	await page.goBack();
	await expect(page).toHaveURL(initial);
	await expect(page.locator('[data-slot="card"]')).toHaveCount(12);
});

test("descarta la búsqueda anterior aunque su respuesta llegue al final", async ({
	page,
}) => {
	// Simulate a transport that cannot cancel an in-flight search.
	await page.addInitScript(() => {
		const originalFetch = window.fetch.bind(window);
		window.fetch = (input, init) =>
			originalFetch(input, { ...init, signal: null });
	});
	let release = () => {};
	const delayed = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route("**/api/products?search=polo&*", async (route) => {
		const response = await route.fetch();
		await delayed;
		await route.fulfill({ response });
	});
	await page.goto("/");
	const search = page.getByRole("searchbox");
	const previous = page.waitForRequest("**/api/products?search=polo&*");
	await search.fill("polo");
	await previous;
	await search.fill("bomber");
	const bomber = page.getByText("Casaca bomber");
	await expect(bomber).toBeVisible();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(1);
	const late = page.waitForResponse("**/api/products?search=polo&*");
	release();
	await (await late).finished();
	await expect(search).toHaveValue("bomber");
	await expect(bomber).toBeVisible();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(1);
});

test("conserva la primera página y reintenta solo la segunda si falla", async ({
	page,
}) => {
	let fail = true;
	let firstPageRequests = 0;
	await page.route("**/api/products?*", (route) => {
		const current = new URL(route.request().url()).searchParams.get("page");
		if (current === "1") firstPageRequests++;
		if (current === "2" && fail) return route.fulfill({ status: 500 });
		return route.continue();
	});
	await page.goto("/");
	const cards = page.locator('[data-slot="card"]');
	await expect(cards).toHaveCount(12);
	const initialRequests = firstPageRequests;
	await page.keyboard.press("End");
	const alert = page.getByRole("alert");
	await expect(alert).toContainText("No se pudieron cargar más productos");
	await expect(cards).toHaveCount(12);
	fail = false;
	await page.getByRole("button", { name: "Reintentar" }).click();
	await expect(cards).toHaveCount(20);
	expect(firstPageRequests).toBe(initialRequests);
	await expect(alert).toHaveCount(0);
});

test("respeta los precios de la URL aunque superen el inventario", async ({
	page,
}) => {
	const min = page.getByRole("slider", { name: "Precio mínimo" });
	const max = page.getByRole("slider", { name: "Precio máximo" });
	await page.goto("/?minPriceCents=900000");
	await expect(min).toHaveAttribute("aria-valuenow", "9000");
	await expect(max).toHaveAttribute("aria-valuenow", "9000");
	await expect(min).toHaveAttribute("aria-valuemax", "9000");
	await expect(page).toHaveURL(/minPriceCents=900000/);
	await page.goto("/?maxPriceCents=950000");
	await expect(max).toHaveAttribute("aria-valuemax", "9500");
	await expect(max).toHaveAttribute("aria-valuenow", "9500");
});

test("anuncia resultados y permite elegir calzado al ampliar las tallas", async ({
	page,
}) => {
	await page.goto("/");
	const status = page
		.getByRole("status")
		.filter({ hasText: "Resultados actualizados" });
	await expect(status).toContainText("visibles: 12.");
	await page.getByRole("checkbox", { name: "Polos" }).check();
	await expect(status).toContainText("visibles: 2.");
	await page.getByRole("checkbox", { name: "Zapatillas" }).check();
	const size = page.getByRole("button", { name: "43", exact: true });
	await size.click();
	await expect(size).toHaveAttribute("aria-pressed", "true");
});

test("muestra esqueletos solo mientras carga la primera página", async ({
	page,
}) => {
	let release = () => {};
	const delayed = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route("**/api/products?page=1", async (route) => {
		await delayed;
		await route.continue();
	});
	await page.goto("/");
	const grid = page.getByRole("region", { name: "Productos", exact: true });
	const skeletons = grid.locator('[data-slot="skeleton"]');
	try {
		await expect(skeletons.first()).toBeVisible();
		await expect(
			page.getByRole("status").filter({ hasText: "Cargando productos" }),
		).toBeAttached();
	} finally {
		release();
	}
	await expect(grid.locator('[data-slot="card"]')).toHaveCount(12);
	await expect(skeletons).toHaveCount(0);
});

test("mantiene los filtros y el buscador fijos y recupera el encabezado al subir", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 800 });
	await page.goto("/");
	const header = page.getByRole("banner");
	const search = page.getByRole("searchbox");
	const category = page.getByRole("checkbox", { name: "Polos" });
	await expect(category).toBeVisible();
	await expect(page.locator('[data-slot="card"]')).toHaveCount(12);
	await page.evaluate(() => window.scrollTo(0, 280));
	await expect
		.poll(() => header.evaluate((el) => el.getBoundingClientRect().bottom))
		.toBeLessThanOrEqual(0);
	const top = (element: typeof search) =>
		element.evaluate((el) => el.getBoundingClientRect().top);
	await expect.poll(() => top(search)).toBe(24);
	const categoryY = await top(category);
	await page.evaluate(() => window.scrollTo(0, 640));
	await expect.poll(() => top(category)).toBe(categoryY);
	await expect(search).toBeInViewport();
	await page.evaluate(() => window.scrollTo(0, 420));
	await expect(header).toBeInViewport({ ratio: 1 });
	await expect.poll(() => top(search)).toBe(88);
	await expect(category).toBeInViewport();
});

test("reserva el espacio de los filtros mientras llegan las opciones", async ({
	page,
}) => {
	let release = () => {};
	const delayed = new Promise<void>((resolve) => {
		release = resolve;
	});
	await page.route("**/api/products/options", async (route) => {
		await delayed;
		await route.continue();
	});
	await page.goto("/");
	const panel = page.getByRole("complementary");
	try {
		await expect(page.locator('[data-slot="card"]')).toHaveCount(12);
		await expect(panel.locator('[data-slot="skeleton"]').first()).toBeVisible();
		await page.setViewportSize({ width: 390, height: 844 });
		await expect(page.locator('[data-slot="skeleton"]:visible')).toHaveCount(1);
		await expect(
			page.getByRole("status", { name: "Cargando filtros" }),
		).toBeVisible();
		await expect(page.getByRole("searchbox")).toBeEnabled();
	} finally {
		release();
	}
	await expect(
		page.getByRole("button", { name: "Filtros", exact: true }),
	).toBeVisible();
	await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
	await page.setViewportSize({ width: 1280, height: 800 });
	await expect(panel.getByRole("checkbox", { name: "Polos" })).toBeVisible();
});

test("distingue el precio seleccionado de los extremos del slider", async ({
	page,
}) => {
	await page.goto("/?maxPriceCents=11500");
	const price = page.getByRole("button", { name: /^Precio/ });
	await expect(price).toHaveText(/Hasta S\/\s*115/);
	await page.getByRole("slider", { name: "Precio mínimo" }).press("ArrowRight");
	await expect(price).toHaveText(/S\/\s*1 – S\/\s*115/);
	await price.click();
	await expect(price).toHaveText(/S\/\s*1 – S\/\s*115/);
});

test("reemplaza la última página si el catálogo se reduce durante el scroll", async ({
	page,
}) => {
	await page.route("**/api/products?page=2", async (route) => {
		const response = await route.fetch({
			url: new URL("/api/products?page=1", route.request().url()).href,
		});
		const { docs, info } = await response.json();
		await route.fulfill({
			json: {
				docs: docs.slice(0, 10),
				info: { ...info, total: 10, totalPages: 1, hasNextPage: false },
			},
		});
	});
	await page.goto("/");
	const cards = page
		.getByRole("region", { name: "Productos", exact: true })
		.locator('[data-slot="card"]');
	await expect(cards).toHaveCount(12);
	await page.keyboard.press("End");
	await expect(cards).toHaveCount(10);
});
