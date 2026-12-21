import type { AppType } from "@talla-clara/api/rpc";
import { hc } from "hono/client";

export const client = hc<AppType>("/");

export function withSignal(signal: AbortSignal) {
	return { init: { signal } };
}
