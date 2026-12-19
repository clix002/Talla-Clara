import {
	type CounterAction,
	counterSchema,
} from "@talla-clara/shared/schemas/counter";
import { client } from "@/lib/api";

const api = client.api.counter;

async function parseCounter(response: Response) {
	if (!response.ok) throw new Error("No se pudo actualizar el contador.");
	return counterSchema.parse(await response.json());
}

export async function getCounter(signal: AbortSignal) {
	return parseCounter(await api.$get({}, { init: { signal } }));
}

export async function changeCounter(action: CounterAction) {
	return parseCounter(await api[action].$post());
}
