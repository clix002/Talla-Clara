import { xor } from "es-toolkit";
import { isEmpty } from "es-toolkit/compat";

/**
 * Adds the ID to the selection or removes it if already selected.
 * Returns `undefined` when the last ID is removed so the URL omits the filter.
 */
export function toggleSelection(values: string[] = [], id: string) {
	const next = xor(values, [id]);
	return isEmpty(next) ? undefined : next;
}
