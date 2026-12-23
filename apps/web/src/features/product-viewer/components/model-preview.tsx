import { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { RetryAlert } from "@/components/retry-alert";
import { ModelLoader } from "@/features/product-viewer/components/model-loader";
import type { ProductViewerProps } from "@/features/product-viewer/types";

const Viewer = lazy(
	() => import("@/features/product-viewer/components/viewer"),
);

export function ModelPreview(props: ProductViewerProps) {
	const { product, garments } = props;
	const selected = garments.find(({ slot }) => slot === product.slot);
	const imageUrl =
		(selected && product.images[selected.color.id]) ?? product.imageUrl;
	return (
		<ErrorBoundary
			key={product.modelId}
			fallbackRender={({ resetErrorBoundary }) => (
				<div className="flex h-full flex-col items-center justify-center gap-4 px-5 pt-16">
					{imageUrl && (
						<img
							className="min-h-0 max-h-[50%] rounded-xl object-contain"
							src={imageUrl}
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
			<Suspense fallback={<ModelLoader />}>
				<Viewer {...props} />
			</Suspense>
		</ErrorBoundary>
	);
}
