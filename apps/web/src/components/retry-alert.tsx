import { Alert, AlertTitle } from "@talla-clara/ui/components/alert";
import { Button } from "@talla-clara/ui/components/button";
import { CircleAlert } from "lucide-react";

interface RetryAlertProps {
	message: string;
	onRetry: () => void;
}

export function RetryAlert({ message, onRetry }: RetryAlertProps) {
	return (
		<Alert variant="destructive" className="mb-4 gap-y-3 p-4">
			<CircleAlert aria-hidden="true" />
			<AlertTitle>{message}</AlertTitle>
			<Button
				variant="outline"
				size="sm"
				className="col-start-2 justify-self-start text-foreground"
				onClick={() => onRetry()}
			>
				Reintentar
			</Button>
		</Alert>
	);
}
