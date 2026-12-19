import { eq, sql } from "drizzle-orm";
import { db } from "../../../db/index.js";
import { counters } from "../../../db/schemas/counter.js";

const current = eq(counters.id, 1);
const fields = { value: counters.value };

export async function readCounter() {
	const [counter] = await db.select(fields).from(counters).where(current);
	if (!counter) throw new Error("Contador sin inicializar");
	return counter;
}

export async function changeCounter(delta: -1 | 0 | 1) {
	const value = delta === 0 ? 0 : sql`${counters.value} + ${delta}`;
	const [counter] = await db
		.update(counters)
		.set({ value })
		.where(current)
		.returning(fields);
	if (!counter) throw new Error("Contador sin inicializar");
	return counter;
}
