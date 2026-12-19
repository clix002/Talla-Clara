import { expect, test } from "@playwright/test";

test("guarda los cambios, permite negativos y reinicia", async ({ page }) => {
	await page.goto("/");
	const value = page.getByLabel("Valor del contador");
	await expect(value).toHaveText("0");
	const add = page.getByRole("button", { name: /Sumar/ });
	await add.click();
	await expect(add).toBeEnabled();
	await page.reload();
	await expect(value).toHaveText("1");
	await page.getByRole("button", { name: "Reiniciar" }).click();
	await expect(value).toHaveText("0");
	await page.getByRole("button", { name: /Restar/ }).click();
	await expect(value).toHaveText("-1");
	await expect(add).toBeEnabled();
	await page.reload();
	await expect(value).toHaveText("-1");
});

test("muestra el cambio optimista y lo revierte al fallar", async ({
	page,
}) => {
	await page.goto("/");
	const value = page.getByLabel("Valor del contador");
	await expect(value).toBeVisible();
	const initial = Number(await value.textContent());
	const pending = Promise.withResolvers<void>();
	await page.route("**/api/counter/increment", async (route) => {
		await pending.promise;
		await route.fulfill({ status: 503 });
	});
	await page.getByRole("button", { name: /Sumar/ }).click();
	try {
		await expect(value).toHaveText(String(initial + 1));
	} finally {
		pending.resolve();
	}
	await expect(value).toHaveText(String(initial));
	await expect(page.getByText(/No se pudo confirmar/)).toBeVisible();
});

test("documenta las cuatro operaciones y sirve Scalar", async ({ request }) => {
	const doc = await (await request.get("/api/openapi.json")).json();
	expect(doc.paths["/api/counter"].get).toBeDefined();
	for (const action of ["increment", "decrement", "reset"]) {
		expect(doc.paths[`/api/counter/${action}`].post).toBeDefined();
	}
	expect(await (await request.get("/api/docs")).text()).toContain(
		"/api/openapi.json",
	);
});

test("permite reintentar si falla la carga inicial", async ({ page }) => {
	await page.route("**/api/counter", (route) => route.fulfill({ status: 503 }));
	await page.goto("/");
	await expect(page.getByRole("alert")).toContainText("No se pudo actualizar");
	await page.unroute("**/api/counter");
	await page.getByRole("button", { name: "Reintentar" }).click();
	await expect(page.getByLabel("Valor del contador")).toBeVisible();
});
