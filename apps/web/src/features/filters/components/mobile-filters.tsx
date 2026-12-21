import { Button } from "@talla-clara/ui/components/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@talla-clara/ui/components/sheet";
import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

export function MobileFilters({ children }: { children: ReactNode }) {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button className="h-11 px-4 lg:hidden" variant="outline">
					<SlidersHorizontal />
					Filtros
				</Button>
			</SheetTrigger>
			<SheetContent
				side="left"
				aria-describedby={undefined}
				className="w-[min(90%,360px)] gap-0"
			>
				<SheetTitle className="sr-only">Filtros</SheetTitle>
				<div className="flex-1 overflow-y-auto px-5 pt-12">{children}</div>
				<div className="border-t p-4">
					<SheetClose asChild>
						<Button className="h-11 w-full">Ver resultados</Button>
					</SheetClose>
				</div>
			</SheetContent>
		</Sheet>
	);
}
