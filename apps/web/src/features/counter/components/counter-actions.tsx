import type { Counter } from "@talla-clara/shared/schemas/counter";
import { Button } from "@talla-clara/ui/components/button";
import { useCounterMutation } from "../api/use-counter-mutation";

export function CounterActions({ value }: Counter) {
	const mutation = useCounterMutation();
	return (
		<div className="grid grid-cols-2 gap-3">
			<Button
				size="lg"
				variant="outline"
				disabled={mutation.isPending}
				onClick={() => mutation.mutate("decrement")}
			>
				− Restar
			</Button>
			<Button
				size="lg"
				disabled={mutation.isPending}
				onClick={() => mutation.mutate("increment")}
			>
				+ Sumar
			</Button>
			<Button
				variant="ghost"
				className="col-span-2"
				disabled={mutation.isPending || value === 0}
				onClick={() => mutation.mutate("reset")}
			>
				Reiniciar
			</Button>
		</div>
	);
}
