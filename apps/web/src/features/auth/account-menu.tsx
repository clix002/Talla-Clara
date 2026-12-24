import { roles } from "@talla-clara/shared/schemas/auth.schema";
import { Button } from "@talla-clara/ui/components/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@talla-clara/ui/components/popover";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, UserRound } from "lucide-react";
import { toast } from "sonner";
import { useAccount } from "@/features/auth/auth-provider";
import { authClient } from "@/features/auth/client";
import { adminKeys, favoriteKeys } from "@/lib/query-keys";

export function AccountMenu() {
	const { user, login, loading } = useAccount();
	const cache = useQueryClient();
	const navigate = useNavigate();
	async function logout() {
		const { error } = await authClient.signOut();
		if (error) return toast.error("No se pudo cerrar la sesión.");
		cache.removeQueries({ queryKey: favoriteKeys.all });
		cache.removeQueries({ queryKey: adminKeys.all });
		await navigate({ to: "/" });
	}
	if (!user)
		return (
			<Button
				variant="ghost"
				disabled={loading}
				className="ml-auto rounded-full px-2 sm:px-4"
				aria-label="Iniciar sesión"
				onClick={() => login()}
			>
				<UserRound className="size-5" />
				<span className="hidden md:inline">Iniciar sesión</span>
			</Button>
		);
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					variant="ghost"
					className="ml-auto size-9 rounded-full bg-brand font-bold"
					aria-label="Mi cuenta"
				>
					{user.name.slice(0, 1).toUpperCase()}
				</Button>
			</PopoverTrigger>
			<PopoverContent align="end" className="w-60 gap-1 rounded-2xl p-3">
				<p className="truncate border-b px-2 pb-3 font-semibold">{user.name}</p>
				<Button variant="ghost" asChild className="justify-between">
					<Link to="/favorites">
						Favoritos
						<Heart />
					</Link>
				</Button>
				{user.role === roles.admin && (
					<Button variant="ghost" className="justify-start" asChild>
						<Link to="/admin">Administración</Link>
					</Button>
				)}
				<Button
					variant="ghost"
					className="justify-start text-destructive"
					onClick={logout}
				>
					Cerrar sesión
				</Button>
			</PopoverContent>
		</Popover>
	);
}
