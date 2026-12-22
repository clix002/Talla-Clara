import type { ProductDetail } from "@talla-clara/shared/schemas/products";
import * as Effect from "effect/Effect";

function download(url: string) {
	return Effect.tryPromise(async (signal) => {
		const response = await fetch(url, { signal });
		if (!response.ok)
			throw new Error(`Descarga 3D fallida (${response.status})`);
		return response.arrayBuffer();
	});
}

export function downloadModel(
	{ glbUrl, zonesUrl }: ProductDetail["model"],
	signal: AbortSignal,
) {
	const files = Effect.all(
		{ data: download(glbUrl), zones: download(zonesUrl) },
		{ concurrency: 2 },
	);
	return Effect.runPromise(files, { signal });
}
