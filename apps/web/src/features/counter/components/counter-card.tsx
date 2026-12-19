import { Button } from "@talla-clara/ui/components/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@talla-clara/ui/components/card";
import { useCounterQuery } from "../api/use-counter-query";
import { CounterActions } from "./counter-actions";

export function CounterCard() {
	const query = useCounterQuery();
	return (
		<Card className="w-full max-w-sm gap-6 rounded-2xl py-7 shadow-sm">
			<CardHeader className="gap-2 px-7">
				<p className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
					<span
						aria-hidden="true"
						className="h-3 w-8 rounded-sm bg-lime-300 bg-[repeating-linear-gradient(90deg,transparent_0_5px,currentColor_5px_6px)] bg-size-[100%_50%] bg-repeat-x"
					/>
					Talla Clara
				</p>
				<CardTitle className="text-2xl font-semibold tracking-tight">
					<h1>Contador</h1>
				</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4 px-7 text-center">
				{query.isPending && <p role="status">Cargando contador…</p>}
				{query.data && (
					<>
						<output
							aria-label="Valor del contador"
							className="block py-4 text-6xl font-medium tracking-tight tabular-nums"
						>
							{query.data.value}
						</output>
						<CounterActions value={query.data.value} />
					</>
				)}
				{query.isError && (
					<>
						<p role="alert">No se pudo actualizar el contador.</p>
						<Button onClick={() => query.refetch()}>Reintentar</Button>
					</>
				)}
			</CardContent>
		</Card>
	);
}
