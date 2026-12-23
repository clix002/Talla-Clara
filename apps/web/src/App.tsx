import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { router } from "@/router";

const queryClient = new QueryClient({
	defaultOptions: { queries: { retry: 1 } },
});
export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
			<Toaster richColors />
		</QueryClientProvider>
	);
}
