import { sql } from "drizzle-orm";
import { db } from "@/db/index";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export function readTransaction<T>(read: (tx: Transaction) => Promise<T>) {
	return db.transaction(
		async (tx) => {
			await tx.execute(sql`SET LOCAL statement_timeout = '3s'`);
			return read(tx);
		},
		{ isolationLevel: "repeatable read", accessMode: "read only" },
	);
}
