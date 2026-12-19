import type { Counter } from "@talla-clara/shared/schemas/counter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { nextCounter } from "../model/next-counter";
import { changeCounter } from "./counter.api";
import { counterKey } from "./counter.keys";

export function useCounterMutation() {
	const cache = useQueryClient();
	return useMutation({
		mutationFn: changeCounter,
		onMutate: async (action) => {
			await cache.cancelQueries({ queryKey: counterKey });
			const previous = cache.getQueryData<Counter>(counterKey);
			if (previous)
				cache.setQueryData(counterKey, nextCounter(previous, action));
			return previous;
		},
		onError: (_error, _action, previous) => {
			if (previous) cache.setQueryData(counterKey, previous);
			toast.error("No se pudo confirmar el cambio. Inténtalo de nuevo.");
		},
		onSuccess: (counter) => cache.setQueryData(counterKey, counter),
		onSettled: () => cache.invalidateQueries({ queryKey: counterKey }),
	});
}
