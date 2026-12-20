import { buildFilters, type FilterModel } from "@/db/filters/registry";
import { pageInfo, parsePage } from "@/db/pagination/page";
import { fetchPage } from "@/db/pagination/query";
import type { PageOptions, PageQuery, PageResult } from "@/db/pagination/types";

export type { PageQuery } from "@/db/pagination/types";

export function paginate<
	Model extends FilterModel,
	const Options extends PageOptions<Model> = Record<never, never>,
>(
	model: Model,
	params: PageQuery<NoInfer<Model>>,
	options?: Options,
): Promise<PageResult<Model, Options>>;
export async function paginate(
	model: FilterModel,
	{ page, pageSize, ...filters }: PageQuery<FilterModel>,
	options: PageOptions<FilterModel> = {},
) {
	const requestedPage = parsePage({ page, pageSize });
	const where = buildFilters(model, filters);
	const { items, total } = await fetchPage({
		model,
		where,
		options,
		limit: requestedPage.limit,
		offset: requestedPage.offset,
	});

	return { items, pagination: pageInfo(requestedPage, total) };
}
