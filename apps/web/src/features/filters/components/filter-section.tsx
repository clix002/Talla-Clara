import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@talla-clara/ui/components/accordion";
import { Button } from "@talla-clara/ui/components/button";
import { Trash2 } from "lucide-react";
import type { ReactNode } from "react";

export function FilterSection({
	value,
	title,
	summary,
	onClear,
	children,
}: {
	value: string;
	title: string;
	summary?: string;
	onClear?: () => void;
	children: ReactNode;
}) {
	return (
		<AccordionItem
			value={value}
			className="relative border-t first:border-t-0 not-last:border-b-0"
		>
			<AccordionTrigger className="items-center rounded-none pt-6 pb-5 [[data-slot=accordion-item]:first-child_&]:pt-3 text-[17px] font-semibold hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-foreground">
				{title}
				{summary && (
					<span className="ml-auto rounded-md bg-muted px-2 py-1 text-sm font-semibold tabular-nums">
						{summary}
					</span>
				)}
			</AccordionTrigger>
			{onClear && (
				<Button
					type="button"
					variant="ghost"
					size="icon-sm"
					aria-label="Limpiar filtros"
					title="Limpiar filtros"
					onClick={onClear}
					className="absolute top-2 right-8 text-muted-foreground hover:text-foreground"
				>
					<Trash2 />
				</Button>
			)}
			<AccordionContent className="pb-8">{children}</AccordionContent>
		</AccordionItem>
	);
}
