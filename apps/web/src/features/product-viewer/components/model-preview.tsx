import { Spinner } from "@talla-clara/ui/components/spinner";
import { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { RetryAlert } from "@/components/retry-alert";
import type { ProductViewerProps } from "../types";

const Viewer = lazy(() => import("./viewer"));

export function ModelPreview({ product, variant }: ProductViewerProps) {
	return (
		<ErrorBoundary
			fallbackRender={({ resetErrorBoundary }) => (
				<div className="flex h-full flex-col items-center justify-center gap-4 px-5 pt-16">
					{product.imageUrl && (
						<img
							className="min-h-0 max-h-[50%] rounded-xl object-contain"
							src={product.imageUrl}
							alt={product.name}
						/>
					)}
					<RetryAlert
						message="No se pudo abrir la vista 3D. Comprueba la conexión y el soporte de WebGL."
						onRetry={resetErrorBoundary}
					/>
				</div>
			)}
		>
			<Suspense
				fallback={
					<div className="grid h-full place-items-center">
						<Spinner aria-label="Cargando visor" className="size-7" />
					</div>
				}
			>
				<Viewer key={product.modelId} product={product} variant={variant} />
			</Suspense>
		</ErrorBoundary>
	);
}
