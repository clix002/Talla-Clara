import type {
	Counter,
	CounterAction,
} from "@talla-clara/shared/schemas/counter";

export function nextCounter(
	{ value }: Counter,
	action: CounterAction,
): Counter {
	const next = { increment: value + 1, decrement: value - 1, reset: 0 };
	return { value: next[action] };
}
