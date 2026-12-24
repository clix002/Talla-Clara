import type { PageInfo } from "@talla-clara/shared/schemas/pagination.schema";
import { Button } from "@talla-clara/ui/components/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
	info: PageInfo;
	onPageChange: (page: number) => void;
	disabled?: boolean;
}

export function PaginationControls({
	info,
	onPageChange,
	disabled = false,
}: PaginationControlsProps) {
	if (info.totalPages <= 1) return null;

	return (
		<nav
			aria-label="Paginación"
			className="mt-8 flex items-center justify-center gap-4"
		>
			<Button
				type="button"
				variant="outline"
				disabled={disabled || !info.hasPreviousPage}
				onClick={() => onPageChange(info.page - 1)}
			>
				<ChevronLeft aria-hidden="true" />
				Anterior
			</Button>
			<span className="text-sm text-muted-foreground tabular-nums">
				Página {info.page} de {info.totalPages}
			</span>
			<Button
				type="button"
				variant="outline"
				disabled={disabled || !info.hasNextPage}
				onClick={() => onPageChange(info.page + 1)}
			>
				Siguiente
				<ChevronRight aria-hidden="true" />
			</Button>
		</nav>
	);
}
