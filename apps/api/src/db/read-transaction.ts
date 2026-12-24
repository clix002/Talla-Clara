import { sql } from "drizzle-orm";
import { db } from "@/db/index";

const STATEMENT_TIMEOUT = "3s" satisfies `${number}s`;

export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export function readTransaction<T>(read: (tx: Transaction) => Promise<T>) {
	return db.transaction(
		async (tx) => {
			await tx.execute(
				sql`SELECT set_config('statement_timeout', ${STATEMENT_TIMEOUT}, true)`,
			);
			return read(tx);
		},
		{ isolationLevel: "repeatable read", accessMode: "read only" },
	);
}
