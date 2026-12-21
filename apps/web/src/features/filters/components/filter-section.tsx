import {
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@talla-clara/ui/components/accordion";
import type { ReactNode } from "react";

export function FilterSection({
	value,
	title,
	children,
}: {
	value: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<AccordionItem
			value={value}
			className="border-t first:border-t-0 not-last:border-b-0"
		>
			<AccordionTrigger className="items-center rounded-none pt-6 pb-5 [[data-slot=accordion-item]:first-child_&]:pt-3 text-[17px] font-semibold hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-foreground">
				{title}
			</AccordionTrigger>
			<AccordionContent className="pb-8">{children}</AccordionContent>
		</AccordionItem>
	);
}
