import { Skeleton } from "@talla-clara/ui/components/skeleton";
import { range } from "es-toolkit";

export function FilterPanelSkeleton() {
	return (
		<div aria-hidden="true" className="divide-y motion-reduce:**:animate-none">
			<div className="grid gap-4 pt-3 pb-8">
				<Skeleton className="mb-2 h-5 w-24" />
				{range(8).map((id) => (
					<div key={id} className="flex h-5 items-center gap-3.5">
						<Skeleton className="size-[18px] rounded-sm" />
						<Skeleton className="h-4 w-1/3" />
					</div>
				))}
			</div>
			<div className="pt-6 pb-8">
				<Skeleton className="mb-6 h-5 w-12" />
				<div className="grid grid-cols-5 gap-1.5">
					{range(5).map((id) => (
						<Skeleton key={id} className="h-10" />
					))}
				</div>
			</div>
			<div className="pt-6 pb-8">
				<Skeleton className="mb-6 h-5 w-14" />
				<div className="grid grid-cols-5 gap-y-4 p-1">
					{range(10).map((id) => (
						<Skeleton key={id} className="size-8 rounded-full" />
					))}
				</div>
			</div>
			<div className="pt-6">
				<Skeleton className="mb-7 h-5 w-16" />
				<Skeleton className="h-2 w-full" />
				<div className="mt-5 flex justify-between">
					<Skeleton className="h-4 w-10" />
					<Skeleton className="h-4 w-14" />
				</div>
			</div>
		</div>
	);
}
