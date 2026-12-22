import { Skeleton } from "@talla-clara/ui/components/skeleton";
export function ProductInfoSkeleton() {
	return (
		<>
			<Skeleton className="aspect-[7/8] rounded-2xl md:aspect-[6/7] md:max-h-[calc(100dvh-10rem)] md:min-h-[30rem]" />
			<div aria-hidden className="grid gap-6">
				<Skeleton className="h-12 w-4/5" />
				<Skeleton className="h-8 w-28" />
				<Skeleton className="mt-6 size-9 rounded-full" />
				<Skeleton className="h-12 w-4/5" />
				<Skeleton className="h-14" />
			</div>
		</>
	);
}
