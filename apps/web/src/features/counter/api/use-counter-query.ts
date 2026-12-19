import { useQuery } from "@tanstack/react-query";
import { getCounter } from "./counter.api";

import { counterKey } from "./counter.keys";

export function useCounterQuery() {
	return useQuery({
		queryKey: counterKey,
		queryFn: ({ signal }) => getCounter(signal),
		retry: 1,
	});
}
