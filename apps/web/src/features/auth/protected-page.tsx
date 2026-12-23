import { roles } from "@talla-clara/shared/schemas/auth.schema";
import { Spinner } from "@talla-clara/ui/components/spinner";
import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { useAccount } from "@/features/auth/auth-provider";

export function ProtectedPage({
	admin,
	children,
}: {
	admin?: boolean;
	children: ReactNode;
}) {
	const { user, loading } = useAccount();
	if (loading) return <Spinner className="mx-auto mt-20" />;
	if (!user || (admin && user.role !== roles.admin))
		return <Navigate to="/" replace />;
	return (
		<>
			<SiteHeader />
			<main className="page-width py-8">{children}</main>
		</>
	);
}
