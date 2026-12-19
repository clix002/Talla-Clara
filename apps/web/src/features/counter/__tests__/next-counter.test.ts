import { describe, expect, it } from "vitest";
import { nextCounter } from "../model/next-counter";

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
});
