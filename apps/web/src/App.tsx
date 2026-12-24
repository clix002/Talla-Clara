import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { AuthProvider } from "@/features/auth/auth-provider";
import { usePendingFavorite } from "@/features/favorites/use-pending-favorite";
import { router } from "@/router";

const queryClient = new QueryClient({
	defaultOptions: { queries: { retry: 1 } },
});
function AppRouter() {
	usePendingFavorite();
	return <RouterProvider router={router} />;
}

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<AuthProvider>
				<AppRouter />
			</AuthProvider>
			<Toaster richColors />
		</QueryClientProvider>
	);
}
