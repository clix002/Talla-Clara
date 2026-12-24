import { Button } from "@talla-clara/ui/components/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@talla-clara/ui/components/popover";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@talla-clara/ui/components/sheet";
import { cn } from "@talla-clara/ui/lib/utils";
import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

export function FilterMenu({
	children,
	compact,
}: {
	children: ReactNode;
	compact: boolean;
}) {
	const trigger = (
		<Button className="h-11 px-4" variant="outline">
			<SlidersHorizontal />
			Filtros
		</Button>
	);
	return (
		<>
			{compact && (
				<div className="hidden md:block">
					<Popover>
						<PopoverTrigger asChild>{trigger}</PopoverTrigger>
						<PopoverContent
							align="end"
							sideOffset={8}
							collisionPadding={12}
							aria-label="Filtros"
							className="max-h-[min(36rem,var(--radix-popover-content-available-height))] w-80 overflow-y-auto overscroll-contain rounded-2xl px-5 py-2 shadow-xl [scrollbar-width:thin]"
						>
							{children}
						</PopoverContent>
					</Popover>
				</div>
			)}
			<div className={cn(compact && "md:hidden")}>
				<Sheet>
					<SheetTrigger asChild>{trigger}</SheetTrigger>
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
			</div>
		</>
	);
}
