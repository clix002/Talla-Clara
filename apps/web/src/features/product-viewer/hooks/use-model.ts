import type { ProductDetail } from "@talla-clara/shared/schemas/product-detail.schema";
import { useEffect, useState } from "react";
import { useErrorBoundary } from "react-error-boundary";
import {
	loadModel,
	type Model,
} from "@/features/product-viewer/scene/load-model";

export function useModel(source: ProductDetail["model"]) {
	const [model, setModel] = useState<Model>();
	const { showBoundary } = useErrorBoundary();

	useEffect(() => {
		const controller = new AbortController();
		const { signal } = controller;
		let loaded: Model | undefined;
		loadModel(source, signal)
			.then((result) => {
				if (signal.aborted) return result.dispose();
				loaded = result;
				setModel(result);
			})
			.catch((error) => {
				if (!signal.aborted) showBoundary(error);
			});
		return () => {
			controller.abort();
			loaded?.dispose();
		};
	}, [source, showBoundary]);

	return model;
}
