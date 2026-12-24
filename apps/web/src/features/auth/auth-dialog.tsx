import { Button } from "@talla-clara/ui/components/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@talla-clara/ui/components/dialog";
import { useState } from "react";
import { EmailForm } from "@/features/auth/email-form";

interface Props {
	onClose: () => void;
	onSuccess: () => void;
}
export function AuthDialog({ onClose, onSuccess }: Props) {
	const [register, setRegister] = useState(false);
	return (
		<Dialog
			open
			onOpenChange={(open) => {
				if (!open) onClose();
			}}
		>
			<DialogContent className="max-h-[92dvh] overflow-y-auto rounded-3xl p-7 text-center sm:max-w-[440px] sm:p-8 [&_.absolute]:top-4 [&_.absolute]:right-4 [&_.absolute]:rounded-full [&_.absolute]:bg-muted">
				<img src="/favicon.svg" className="mx-auto size-11" alt="Talla Clara" />
				<DialogTitle className="text-[28px] leading-tight font-bold tracking-tight">
					{register ? "Crea tu cuenta" : "Inicia sesión"}
				</DialogTitle>
				<DialogDescription className="mb-2 text-base">
					Guarda tus favoritos en tu cuenta.
				</DialogDescription>
				<EmailForm
					key={String(register)}
					register={register}
					onSwitch={() => setRegister(!register)}
					onSuccess={onSuccess}
				/>
				<DialogClose asChild>
					<Button variant="ghost" className="h-10 text-base">
						Seguir como invitado
					</Button>
				</DialogClose>
			</DialogContent>
		</Dialog>
	);
}
