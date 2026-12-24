import { expect, test } from "@playwright/test";

test("devuelve precios, imágenes y opciones sin duplicados", async ({
	request,
}) => {
	const response = await request.get("/api/products?search=%25");
	expect(response.status()).toBe(200);
	const body = await response.json();
	expect(Object.keys(body).sort()).toEqual(["docs", "info"]);
	const { docs, info } = body;
	expect(info).toEqual({
		page: 1,
		pageSize: 12,
		total: 1,
		totalPages: 1,
		hasNextPage: false,
		hasPreviousPage: false,
	});
	expect(docs).toEqual([
		{
			id: "1",
			name: "Prueba 100%",
			isFavorite: false,
			defaultVariant: {
				id: expect.any(Number),
				priceCents: 1000,
				currency: "PEN",
				stock: 1,
				color: { id: "black", name: "Negro", hex: "#000000" },
				size: { id: "s", label: "S", system: "alpha" },
			},
			modelId: "a",
			slot: "upper",
			imageUrl: "https://catalog-test.ufs.sh/f/polo.webp",
			images: {},
			category: { id: "fixtures", name: "Pruebas" },
			colors: [
				{ id: "black", name: "Negro", hex: "#000000" },
				{ id: "red", name: "Rojo", hex: "#ff0000" },
			],
			sizes: [
				{ id: "s", label: "S", system: "alpha" },
				{ id: "m", label: "M", system: "alpha" },
			],
		},
	]);
});

test("pagina productos y calcula el precio solo con variantes coincidentes", async ({
	request,
}) => {
	const url =
		"/api/products?categories=fixtures&colors=black&colors=red&sizes=m&pageSize=1";
	const first = await (await request.get(url)).json();
	expect(first.info).toEqual({
		page: 1,
		pageSize: 1,
		hasPreviousPage: false,
		total: 2,
		totalPages: 2,
		hasNextPage: true,
	});
	expect(first.docs).toMatchObject([
		{
			id: "1",
			defaultVariant: { priceCents: 2000, stock: 2 },
			colors: [{ id: "red" }],
			sizes: [{ id: "m" }],
		},
	]);
	const detail = await (await request.get("/api/products/1")).json();
	expect(detail.variants).toContainEqual(
		expect.objectContaining({
			id: first.docs[0].defaultVariant.id,
			color: expect.objectContaining({ id: "red" }),
			size: expect.objectContaining({ id: "m" }),
			priceCents: first.docs[0].defaultVariant.priceCents,
		}),
	);
	const second = await (await request.get(`${url}&page=2`)).json();
	expect(second.info.page).toBe(2);
	expect(second.info.hasPreviousPage).toBe(true);
	expect(second.docs).toMatchObject([
		{ id: "2", defaultVariant: { priceCents: 1500 }, imageUrl: null },
	]);
});

test("no mezcla talla y color de variantes distintas", async ({ request }) => {
	const response = await request.get(
		"/api/products?collection=men&categories=fixtures&colors=black&sizes=m",
	);
	expect(await response.json()).toMatchObject({
		docs: [],
		info: { total: 0, totalPages: 0 },
	});
});

test("valida los filtros y publica el contrato de productos", async ({
	request,
}) => {
	const doc = await (await request.get("/api/openapi.json")).json();
	expect(doc.paths["/api/products"].get.responses["200"]).toBeDefined();
	for (const query of [
		"page=0",
		"pageSize=101",
		"minPriceCents=12&maxPriceCents=0",
		"collection=other",
		"colors=",
		"unknown=1",
		"sort=ascending",
	]) {
		const response = await request.get(`/api/products?${query}`);
		expect(response.status(), query).toBe(400);
		expect(await response.json()).toMatchObject({ error: expect.any(String) });
	}
});

test("excluye productos sin variantes antes de paginar y contar", async ({
	request,
}) => {
	const response = await request.get(
		"/api/products?categories=fixtures&pageSize=1",
	);
	expect(response.status()).toBe(200);
	expect(await response.json()).toMatchObject({
		docs: [{ id: "1", defaultVariant: { priceCents: 1000, currency: "PEN" } }],
		info: { total: 2, totalPages: 2 },
	});
});

test("filtra por rango de precios y pagina por id", async ({ request }) => {
	const response = await request.get(
		"/api/products?categories=fixtures&minPriceCents=1500&maxPriceCents=2000&pageSize=1",
	);
	expect(await response.json()).toMatchObject({
		docs: [{ id: "1", defaultVariant: { priceCents: 2000 } }],
		info: { total: 2 },
	});
});

test("la API devuelve las tallas de cada categoría y conserva la selección previa", async ({
	request,
}) => {
	const groups = async (params: string) => {
		const response = await request.get(`/api/products/options${params}`);
		expect(response.ok()).toBe(true);
		const { sizeGroups } = await response.json();
		return sizeGroups.map((group: { sizes: { label: string }[] }) =>
			group.sizes.map((size) => size.label),
		);
	};
	expect(await groups("")).toEqual([["XS", "S", "M", "L", "XL"]]);
	expect(await groups("?categories=shorts")).toEqual([["S", "M", "XL"]]);
	expect(await groups("?categories=boots&sizes=m")).toEqual([
		["M"],
		["36", "37", "38", "39", "40"],
	]);
	expect(await groups("?categories=shorts&categories=boots")).toEqual([
		["S", "M", "XL"],
		["36", "37", "38", "39", "40"],
	]);
});
