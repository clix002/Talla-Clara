import { Skeleton } from "@talla-clara/ui/components/skeleton";

export function ProductCardSkeleton() {
	return (
		<div aria-hidden="true" className="motion-reduce:*:animate-none">
			<Skeleton className="aspect-square rounded-xl" />
			<Skeleton className="mt-3 h-5 w-2/3 md:h-6" />
			<Skeleton className="mt-1.5 h-6 w-20 md:h-7 md:w-24" />
		</div>
	);
}
