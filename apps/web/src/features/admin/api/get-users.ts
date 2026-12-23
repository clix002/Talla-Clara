import { client, withSignal } from "@/lib/api";

interface UsersRequest {
	page: number;
	signal: AbortSignal;
}

export async function getUsers({ page, signal }: UsersRequest) {
	const response = await client.api.admin.users.$get(
		{ query: { page } },
		withSignal(signal),
	);
	if (!response.ok) throw new Error("No se pudieron cargar los usuarios.");
	return response.json();
}
