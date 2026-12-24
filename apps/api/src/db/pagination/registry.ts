import { createPaginator } from "@/db/pagination/paginate";
import { queryUsers } from "@/modules/admin/repository";
import { queryFavoriteProducts } from "@/modules/favorites/infrastructure/repository";
import { queryProducts } from "@/modules/products/infrastructure/repository";

export const paginate = {
	favorites: createPaginator(queryFavoriteProducts),
	users: createPaginator(queryUsers),
	products: createPaginator(queryProducts),
};
