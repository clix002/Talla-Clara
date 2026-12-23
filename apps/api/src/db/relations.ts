import { categoriesRelations } from "@/db/relations/categories";
import { colorsRelations } from "@/db/relations/colors";
import { modelsRelations } from "@/db/relations/models";
import { productsRelations } from "@/db/relations/products";
import { sizesRelations } from "@/db/relations/sizes";
import { usersRelations } from "@/db/relations/users";
import { variantsRelations } from "@/db/relations/variants";

export const relations = {
	...categoriesRelations,
	...colorsRelations,
	...modelsRelations,
	...productsRelations,
	...sizesRelations,
	...usersRelations,
	...variantsRelations,
};
