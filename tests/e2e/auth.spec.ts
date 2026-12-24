import { expect, test } from "@playwright/test";

test("el corazón abre el acceso sin navegar, guarda tras registrarse y permite quitar el favorito", async ({
	page,
}) => {
	await page.goto("/?search=Polo");
	const heart = page.getByRole("button", {
		name: /Guardar en favoritos Polo gris/,
	});
	await heart.click();
	await expect(
		page.getByRole("dialog").getByLabel("Correo electrónico"),
	).toBeVisible();
	await page.getByRole("button", { name: "Seguir como invitado" }).click();
	await expect(heart).toHaveAttribute("aria-pressed", "false");
	await expect(page).toHaveURL(/search=Polo/);
	await heart.click();
	const dialog = page.getByRole("dialog");
	await dialog.getByRole("button", { name: "Crear cuenta" }).click();
	await expect(dialog.getByRole("alert")).toHaveCount(0);
	await dialog.getByRole("button", { name: "Crear cuenta" }).click();
	await expect(dialog.getByLabel("Nombre")).toHaveAccessibleDescription(
		"Ingresa tu nombre.",
	);
	await dialog.getByLabel("Nombre").fill("Cliente");
	await dialog.getByLabel("Correo electrónico").fill("cliente@example.test");
	await dialog.getByLabel("Contraseña").fill("Clave-prueba-789");
	await dialog.getByRole("button", { name: "Crear cuenta" }).click();
	await expect(dialog).toBeHidden();
	await expect(
		page.getByRole("button", { name: /Quitar de favoritos Polo gris/ }),
	).toBeVisible();
	await page.reload();
	await page.getByRole("button", { name: "Mi cuenta" }).click();
	await expect(page.getByText("Administración")).toHaveCount(0);
	await page.getByRole("link", { name: "Favoritos" }).click();
	await expect(page.getByRole("link", { name: /Polo gris/ })).toBeVisible();
	await page
		.getByRole("button", { name: /Quitar de favoritos Polo gris/ })
		.click();
	await expect(page.getByText("Aún no tienes favoritos.")).toBeVisible();
	await page.getByRole("button", { name: "Mi cuenta" }).click();
	await page.getByRole("button", { name: "Cerrar sesión" }).click();
	await expect(
		page.getByRole("button", { name: "Iniciar sesión" }),
	).toBeVisible();
});
test("un administrador entra por el mismo modal y puede consultar usuarios", async ({
	page,
}) => {
	await page.goto("/products/10-lower");
	await page.getByRole("button", { name: /Guardar en favoritos/ }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByLabel("Correo electrónico").fill("admin@example.test");
	await dialog.getByLabel("Contraseña").fill("Admin-test-458!");
	await dialog.getByRole("button", { name: "Iniciar sesión" }).click();
	await expect(dialog).toBeHidden();
	await expect(
		page.getByRole("button", { name: /Quitar de favoritos/ }),
	).toBeVisible();
	await page.getByRole("button", { name: "Mi cuenta" }).click();
	await page.getByRole("link", { name: "Administración" }).click();
	await expect(page.getByText("admin@example.test")).toBeVisible();
	const first = await (
		await page.request.get("/api/admin/users?pageSize=1")
	).json();
	expect(first.docs).toHaveLength(1);
	expect(Object.keys(first.docs[0]).sort()).toEqual([
		"email",
		"id",
		"name",
		"role",
	]);
	expect((await page.request.get("/api/admin/users?page=0")).status()).toBe(
		400,
	);
});
test("la API protege los datos y rechaza elevación de rol desde el registro", async ({
	request,
}) => {
	const guest = await request.get("/api/products/05-upper");
	expect((await guest.json()).isFavorite).toBe(false);
	expect(guest.headers()["cache-control"]).toContain("private");
	expect((await request.get("/api/admin/users")).status()).toBe(401);
	expect((await request.get("/api/favorites/products")).status()).toBe(401);
	const data = {
		name: "Usuario",
		email: "prueba@example.test",
		password: "clave-segura-10",
	};
	const response = await request.post("/api/auth/sign-up/email", {
		data: { ...data, role: "admin" },
	});
	if (!response.ok())
		expect(
			(await request.post("/api/auth/sign-up/email", { data })).ok(),
		).toBeTruthy();
	expect((await request.get("/api/admin/users")).status()).toBe(403);
	expect(
		(await (await request.get("/api/products/05-upper")).json()).isFavorite,
	).toBe(false);
	expect(
		await (await request.get("/api/favorites/products")).json(),
	).toMatchObject({ docs: [], info: { total: 0 } });
	expect((await request.put("/api/favorites/05-upper")).status()).toBe(204);
	expect((await request.put("/api/favorites/05-upper")).status()).toBe(204);
	expect(
		(await (await request.get("/api/products/05-upper")).json()).isFavorite,
	).toBe(true);
	const listing = await (await request.get("/api/products?search=Polo")).json();
	expect(listing.docs).toContainEqual(
		expect.objectContaining({ id: "05-upper", isFavorite: true }),
	);
	expect((await request.put("/api/favorites/06-upper")).status()).toBe(204);
	const first = await (
		await request.get("/api/favorites/products?pageSize=1")
	).json();
	expect(first).toMatchObject({
		docs: [{ id: "05-upper", isFavorite: true }],
		info: { total: 2, hasNextPage: true },
	});
	const last = await (
		await request.get("/api/favorites/products?pageSize=1&page=2")
	).json();
	expect(last).toMatchObject({
		docs: [{ id: "06-upper" }],
		info: { total: 2, hasNextPage: false },
	});
	expect(
		(await request.get("/api/favorites/products?pageSize=101")).status(),
	).toBe(400);
	expect(
		(await request.get("/api/products?favoriteUserId=someone")).status(),
	).toBe(400);
});

test("separa favoritos por sesión y permite recorrer usuarios con un orden estable", async ({
	request,
	page,
}) => {
	const signup = await request.post("/api/auth/sign-up/email", {
		data: {
			name: "Prueba",
			email: "aislado@example.test",
			password: "Clave-prueba-789",
		},
	});
	expect(signup.ok()).toBeTruthy();
	expect((await request.put("/api/favorites/07-upper")).status()).toBe(204);
	const admin = page.request;
	expect(
		(
			await admin.post("/api/auth/sign-in/email", {
				data: { email: "admin@example.test", password: "Admin-test-458!" },
			})
		).ok(),
	).toBeTruthy();
	expect(
		(await (await admin.get("/api/products/07-upper")).json()).isFavorite,
	).toBe(false);
	const saved = await (
		await admin.get("/api/favorites/products", {
			params: { userId: (await signup.json()).user.id },
		})
	).json();
	expect(saved.docs).toBeDefined();
	expect(saved.docs).not.toContainEqual(
		expect.objectContaining({ id: "07-upper" }),
	);
	const first = await (await admin.get("/api/admin/users?pageSize=1")).json();
	const second = await (
		await admin.get("/api/admin/users?pageSize=1&page=2")
	).json();
	expect(first.info.hasNextPage).toBe(true);
	expect(second.info.hasPreviousPage).toBe(true);
	expect(first.docs[0].id).not.toBe(second.docs[0].id);
	expect(first.docs[0].email).toBe("aislado@example.test");
	await page.goto("/admin");
	await expect(page.getByText(second.docs[0].email)).toBeVisible();
	await expect(page.getByText(first.docs[0].email)).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Anterior|Siguiente/ }),
	).toHaveCount(0);
	const last = await (
		await admin.get("/api/admin/users?pageSize=1&page=9999")
	).json();
	expect(last.info.page).toBe(first.info.totalPages);
	expect(last.info.hasNextPage).toBe(false);
	expect(last.docs).toHaveLength(1);
});

test("el acceso desde el encabezado muestra errores y permite salir con Escape", async ({
	page,
}) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto("/");
	await page.getByRole("button", { name: "Iniciar sesión" }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByRole("button", { name: "Iniciar sesión" }).click();
	await expect(
		dialog.getByLabel("Correo electrónico"),
	).toHaveAccessibleDescription("Ingresa un correo válido.");
	await expect(dialog.getByLabel("Contraseña")).toHaveAccessibleDescription(
		"Usa al menos 8 caracteres.",
	);
	await dialog.getByLabel("Correo electrónico").fill("sin-cuenta@example.test");
	await dialog.getByLabel("Contraseña").fill("Clave-prueba-789");
	await dialog.getByRole("button", { name: "Iniciar sesión" }).click();
	await expect(dialog.getByRole("alert")).toHaveText(
		"Correo o contraseña incorrectos.",
	);
	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
	await page.goto("/admin");
	await expect(page).toHaveURL("/");
});

test("el corazón cambia antes de la respuesta y revierte si falla sin consultar IDs", async ({
	page,
}) => {
	const signup = await page.request.post("/api/auth/sign-up/email", {
		data: {
			name: "Cliente",
			email: "rollback@example.test",
			password: "Clave-prueba-789",
		},
	});
	expect(signup.ok()).toBeTruthy();
	const statusRequests: string[] = [];
	page.on("request", (request) => {
		if (new URL(request.url()).pathname === "/api/favorites")
			statusRequests.push(request.url());
	});
	await page.goto("/?search=Polo");
	const heart = page.getByRole("button", { name: /favoritos Polo gris/ });
	await expect(heart).toBeEnabled();
	const gate = Promise.withResolvers<void>();
	await page.route(
		"**/api/favorites/05-upper",
		async (route) => {
			await gate.promise;
			await route.fulfill({ status: 500, json: { error: "Error de prueba" } });
		},
		{ times: 1 },
	);
	await heart.click();
	try {
		await expect(heart).toHaveAttribute("aria-pressed", "true");
		await expect(heart).toBeDisabled();
		const otherHeart = page.getByRole("button", {
			name: /favoritos Polo azul lavado/,
		});
		await expect(otherHeart).toBeEnabled();
		await expect(otherHeart).toHaveAttribute("aria-pressed", "false");
	} finally {
		gate.resolve();
	}
	await expect(heart).toHaveAttribute("aria-pressed", "false");
	await expect(
		page.getByText(/No se pudieron actualizar tus favoritos/),
	).toBeVisible();
	await heart.click();
	await expect(heart).toBeEnabled();
	await expect(heart).toHaveAttribute("aria-pressed", "true");
	await page.getByRole("link", { name: /Polo gris/ }).click();
	await expect(heart).toHaveAttribute("aria-pressed", "true");
	await heart.click();
	await expect(heart).toBeEnabled();
	await page.goBack();
	await expect(heart).toHaveAttribute("aria-pressed", "false");
	expect(statusRequests).toEqual([]);
});

test("conserva color y talla al guardar desde el login y al recargar", async ({
	page,
}) => {
	await page.goto("/products/1");
	const red = page.getByRole("button", { name: "Rojo", exact: true });
	const medium = page.getByRole("button", { name: "M", exact: true });
	await red.click();
	await medium.click();
	await expect(page.getByText("S/ 20", { exact: true })).toBeVisible();
	await page.getByRole("button", { name: /Guardar en favoritos/ }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByLabel("Correo electrónico").fill("admin@example.test");
	await dialog.getByLabel("Contraseña").fill("Admin-test-458!");
	await dialog.getByRole("button", { name: "Iniciar sesión" }).click();
	async function expectSelection() {
		await expect(
			page.getByRole("button", { name: /Quitar de favoritos/ }),
		).toBeVisible();
		await expect(red).toHaveAttribute("aria-pressed", "true");
		await expect(medium).toHaveAttribute("aria-pressed", "true");
		await expect(page.getByText("S/ 20", { exact: true })).toBeVisible();
		await expect(page.getByText("Disponible · 2 unidades")).toBeVisible();
	}
	await expectSelection();
	await page.reload();
	await expectSelection();
});

test("favoritos rechaza productos inexistentes y sin variantes", async ({
	request,
}) => {
	const signup = await request.post("/api/auth/sign-up/email", {
		data: {
			name: "Cliente",
			email: "sin-variantes@example.test",
			password: "Clave-prueba-789",
		},
	});
	expect(signup.ok()).toBeTruthy();
	for (const id of ["0", "inexistente"]) {
		expect((await request.put(`/api/favorites/${id}`)).status()).toBe(404);
	}
	expect(
		await (await request.get("/api/favorites/products")).json(),
	).toMatchObject({ docs: [], info: { total: 0 } });
});

test("carga más usuarios al llegar al final sin perder los anteriores", async ({
	page,
}) => {
	const login = await page.request.post("/api/auth/sign-in/email", {
		data: { email: "admin@example.test", password: "Admin-test-458!" },
	});
	expect(login.ok()).toBeTruthy();
	await page.setViewportSize({ width: 1000, height: 500 });
	const requests: number[] = [];
	await page.route("**/api/admin/users?*", async (route) => {
		const pageNumber = Number(
			new URL(route.request().url()).searchParams.get("page"),
		);
		requests.push(pageNumber);
		const docs = Array.from({ length: 12 }, (_, index) => {
			const id = String((pageNumber - 1) * 12 + index + 1);
			return {
				id,
				name: "Cliente",
				email: `cliente${id}@example.test`,
				role: "user",
			};
		});
		await route.fulfill({
			json: {
				docs,
				info: {
					page: pageNumber,
					pageSize: 12,
					total: 24,
					totalPages: 2,
					hasNextPage: pageNumber === 1,
					hasPreviousPage: pageNumber === 2,
				},
			},
		});
	});
	await page.goto("/admin");
	const users = page.getByRole("listitem");
	await expect(users).toHaveCount(12);
	await page.keyboard.press("End");
	await expect(users).toHaveCount(24);
	await expect(users.first()).toContainText("cliente1@example.test");
	await expect(users.last()).toContainText("cliente24@example.test");
	expect(requests).toEqual([1, 2]);
	await expect(page).toHaveURL("/admin");
});

test("cancelar el acceso descarta el favorito antes de otro inicio de sesión", async ({
	page,
}) => {
	await page.goto("/products/06-upper");
	await page.getByRole("button", { name: /Guardar en favoritos/ }).click();
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog")).toBeHidden();
	await page.getByRole("button", { name: "Iniciar sesión" }).click();
	const dialog = page.getByRole("dialog");
	await dialog.getByLabel("Correo electrónico").fill("admin@example.test");
	await dialog.getByLabel("Contraseña").fill("Admin-test-458!");
	await dialog.getByRole("button", { name: "Iniciar sesión" }).click();
	await expect(page.getByRole("button", { name: "Mi cuenta" })).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Guardar en favoritos/ }),
	).toBeEnabled();
});

test("valida antes de enviar y permite corregir las credenciales", async ({
	page,
}) => {
	const attempts: string[] = [];
	await page.route("**/api/auth/sign-in/email", async (route) => {
		attempts.push(route.request().postDataJSON().email);
		await route.continue();
	});
	await page.goto("/");
	await page.getByRole("button", { name: "Iniciar sesión" }).click();
	const dialog = page.getByRole("dialog");
	const submit = dialog.getByRole("button", { name: "Iniciar sesión" });
	await expect(dialog.getByLabel("Correo electrónico")).toBeVisible();
	await expect(dialog.getByRole("alert")).toHaveCount(0);
	await submit.click();
	await expect(dialog.getByText("Ingresa un correo válido.")).toBeVisible();
	expect(attempts).toHaveLength(0);
	await dialog.getByLabel("Correo electrónico").fill("admin@example.test");
	const password = dialog.getByLabel("Contraseña");
	await password.fill("Clave-incorrecta");
	await expect(dialog.getByRole("alert")).toHaveCount(0);
	await submit.click();
	await expect(dialog.getByRole("alert")).toHaveText(
		"Correo o contraseña incorrectos.",
	);
	await password.fill("Admin-test-458!");
	await submit.click();
	await expect(page.getByRole("button", { name: "Mi cuenta" })).toBeVisible();
	expect(attempts).toHaveLength(2);
});
