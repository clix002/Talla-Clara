import { createContext, type ReactNode, useContext } from "react";
import {
	type FilterPath,
	useProductFilters,
} from "@/features/filters/model/use-product-filters";

const FiltersContext = createContext<ReturnType<
	typeof useProductFilters
> | null>(null);

export function FiltersProvider({
	path,
	children,
}: {
	path: FilterPath;
	children: ReactNode;
}) {
	const controls = useProductFilters(path);
	return (
		<FiltersContext.Provider value={controls}>
			{children}
		</FiltersContext.Provider>
	);
}

export function useFilters() {
	const controls = useContext(FiltersContext);
	if (!controls) throw new Error("useFilters requiere FiltersProvider");
	return controls;
}
