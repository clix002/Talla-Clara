import { describe, expect, it } from "vitest";
import { counterSchema } from "../counter.js";

describe("Esquema del contador", () => {
	it.each(["1", null, 1.2, 2147483648])("rechaza el valor %j", (value) => {
		expect(counterSchema.safeParse({ value }).success).toBe(false);
	});
});
