import { Skeleton } from "@talla-clara/ui/components/skeleton";
import { Spinner } from "@talla-clara/ui/components/spinner";

export function SearchToolbarSkeleton() {
	return (
		<Skeleton className="grid h-11 w-24 shrink-0 animate-none place-items-center lg:hidden">
			<Spinner
				aria-label="Cargando filtros"
				className="size-5 motion-reduce:animate-none"
			/>
		</Skeleton>
	);
}
