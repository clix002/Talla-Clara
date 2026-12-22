import { Skeleton } from "@talla-clara/ui/components/skeleton";
export function ProductInfoSkeleton() {
	return (
		<>
			<Skeleton className="aspect-square rounded-2xl" />
			<div aria-hidden className="grid gap-6 md:pt-6">
				<Skeleton className="h-4 w-24" />
				<Skeleton className="h-12 w-4/5" />
				<Skeleton className="h-8 w-28" />
				<Skeleton className="mt-6 size-9 rounded-full" />
				<Skeleton className="h-12 w-4/5" />
				<Skeleton className="h-14" />
			</div>
		</>
	);
}
