import { describe, expect, it } from "vitest";
import { nextCounter } from "../../apps/web/src/features/counter/model/next-counter";
import { counterSchema } from "../../packages/shared/src/schemas/counter";

describe("Contador", () => {
	it.each([
		["increment", 1],
		["decrement", -1],
		["reset", 0],
	] as const)("%s desde cero", (action, value) => {
		expect(nextCounter({ value: 0 }, action)).toEqual({ value });
	});
	it("reinicia sin alterar el objeto de la caché", () => {
		const cached = { value: 10 };
		expect(nextCounter(cached, "reset")).toEqual({ value: 0 });
		expect(cached.value).toBe(10);
	});
	it.each(["1", null, 1.2, 2147483648])("rechaza el valor %j", (value) => {
		expect(counterSchema.safeParse({ value }).success).toBe(false);
	});
});
