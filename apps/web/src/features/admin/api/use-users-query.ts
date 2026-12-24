import { useInfiniteQuery } from "@tanstack/react-query";
import { getUsers } from "@/features/admin/api/get-users";
import { infinitePageOptions, selectPageDocs } from "@/lib/infinite-pages";
import { adminKeys } from "@/lib/query-keys";

export function useUsersQuery() {
	return useInfiniteQuery({
		queryKey: adminKeys.users(),
		...infinitePageOptions,
		queryFn: ({ pageParam, signal }) => getUsers({ page: pageParam, signal }),
		select: selectPageDocs,
	});
}
