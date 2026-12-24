import { afterEach, expect, it, vi } from "vitest";
import { downloadModel } from "@/features/product-viewer/api/download-model";

const source = {
	collection: "men",
	glbUrl: "https://example.com/model",
	zonesUrl: "https://example.com/zones",
} as const;

afterEach(() => vi.unstubAllGlobals());

it("cancela las dos descargas al salir del detalle", async () => {
	const signals: AbortSignal[] = [];
	vi.stubGlobal(
		"fetch",
		(_url: string, { signal }: { signal: AbortSignal }) => {
			signals.push(signal);
			return new Promise<Response>((_, reject) => {
				signal.addEventListener("abort", () => reject(signal.reason));
			});
		},
	);
	const controller = new AbortController();
	const result = downloadModel(source, controller.signal);
	await vi.waitFor(() => expect(signals).toHaveLength(2));
	controller.abort();
	await expect(result).rejects.toBeDefined();
	expect(signals.every((signal) => signal.aborted)).toBe(true);
});
