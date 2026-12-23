import { createContext, type ReactNode, useContext, useState } from "react";
import { AuthDialog } from "@/features/auth/auth-dialog";
import { authClient, type User } from "@/features/auth/client";

interface LoginOptions {
	onCancel?: () => void;
}

interface Account {
	user?: User;
	loading: boolean;
	login: (options?: LoginOptions) => void;
}

const AccountContext = createContext<Account | null>(null);

export function useAccount() {
	const value = useContext(AccountContext);
	if (!value) throw new Error("Falta AuthProvider");
	return value;
}

export function AuthProvider({ children }: { children: ReactNode }) {
	const { data, isPending } = authClient.useSession();
	const [dialog, setDialog] = useState<LoginOptions | null>(null);

	function login(options: LoginOptions = {}) {
		setDialog(options);
	}

	function cancel() {
		dialog?.onCancel?.();
		setDialog(null);
	}

	return (
		<AccountContext.Provider
			value={{ user: data?.user, loading: isPending, login }}
		>
			{children}
			{dialog && (
				<AuthDialog onClose={cancel} onSuccess={() => setDialog(null)} />
			)}
		</AccountContext.Provider>
	);
}
