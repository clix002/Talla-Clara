import type { PaginationInput } from "@talla-clara/shared/schemas/pagination";
import type {
	BuildQueryResult,
	DBQueryConfigRoot,
	DBQueryConfigWith,
	RelationsOrderBy,
} from "drizzle-orm";
import type { FilterModel, Filters } from "@/db/filters/registry";
import type { pageInfo } from "@/db/pagination/page";
import type { relations } from "@/db/relations";

type Schema = typeof relations;

export type PageQuery<Model extends FilterModel> = Filters<Model> &
	PaginationInput;

export type PageOptions<Model extends FilterModel> = {
	columns?: DBQueryConfigRoot<"many", Schema, Schema[Model]>["columns"];
	with?: DBQueryConfigWith<Schema, Schema[Model]["relations"]>;
	orderBy?: RelationsOrderBy<Schema[Model], Schema>;
};

export type PageResult<
	Model extends FilterModel,
	Options extends PageOptions<Model>,
> = {
	items: BuildQueryResult<Schema, Schema[Model], Options>[];
	pagination: ReturnType<typeof pageInfo>;
};
