import { roles } from "@talla-clara/shared/schemas/auth.schema";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { createRoute } from "@tanstack/react-router";
import { LoadMore } from "@/components/load-more";
import { RetryAlert } from "@/components/retry-alert";
import { useUsersQuery } from "@/features/admin/api/use-users-query";
import { ProtectedPage } from "@/features/auth/protected-page";
import { rootRoute } from "@/routes/root";

function AdminUsers() {
	const {
		data: users,
		error,
		refetch,
		hasNextPage,
		isFetching,
		isFetchNextPageError,
		fetchNextPage,
	} = useUsersQuery();
	if (error && !isFetchNextPageError)
		return <RetryAlert message={error.message} onRetry={refetch} />;
	if (!users) return <Spinner />;
	return (
		<section className="mx-auto max-w-3xl">
			<h1 className="mb-6 text-3xl font-bold">Usuarios</h1>
			<ul className="divide-y">
				{users.map((user) => (
					<li
						key={user.id}
						className="flex items-center justify-between gap-3 py-4"
					>
						<div className="min-w-0">
							<p className="truncate font-semibold">{user.name}</p>
							<p className="truncate text-muted-foreground">{user.email}</p>
						</div>
						<span>
							{user.role === roles.admin ? "Administrador" : "Cliente"}
						</span>
					</li>
				))}
			</ul>
			{isFetching && <Spinner />}
			{hasNextPage && !isFetching && !error && (
				<LoadMore onLoad={fetchNextPage} />
			)}
			{isFetchNextPageError && (
				<RetryAlert message={error.message} onRetry={fetchNextPage} />
			)}
		</section>
	);
}
export const adminRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: "/admin",
	component: () => (
		<ProtectedPage admin>
			<AdminUsers />
		</ProtectedPage>
	),
});
