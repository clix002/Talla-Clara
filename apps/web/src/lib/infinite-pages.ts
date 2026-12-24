import type {
	Page,
	PageInfo,
} from "@talla-clara/shared/schemas/pagination.schema";
import type { InfiniteData } from "@tanstack/react-query";

function getNextPageParam({ info }: { info: PageInfo }) {
	return info.hasNextPage ? info.page + 1 : undefined;
}

export function selectPageDocs<Row>({ pages }: InfiniteData<Page<Row>>) {
	const last = pages.at(-1);
	// Al reducirse el total, la última respuesta sustituye a la página ya cargada.
	const currentPages =
		last && last.info.page < pages.length
			? [...pages.slice(0, last.info.page - 1), last]
			: pages;
	return currentPages.flatMap(({ docs }) => docs);
}

export const infinitePageOptions = {
	initialPageParam: 1,
	getNextPageParam,
};
