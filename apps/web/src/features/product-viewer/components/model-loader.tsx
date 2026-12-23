import { Box } from "lucide-react";

export function ModelLoader() {
	return (
		<div
			role="status"
			aria-label="Cargando maniquí"
			className="grid size-full place-items-center rounded-2xl bg-[radial-gradient(ellipse_at_center,#eeeef4,#cccedb)]"
		>
			<div
				aria-hidden
				className="relative grid size-24 place-items-center rounded-full bg-white/45 shadow-[0_18px_40px_-18px_#52546b55] ring-1 ring-white/80"
			>
				<div className="absolute inset-1 rounded-full border-[3px] border-transparent border-t-[#95d935] border-r-[#bafa52] motion-safe:animate-spin motion-safe:[animation-duration:1.5s]" />
				<Box className="size-10 text-foreground/80" strokeWidth={1.4} />
			</div>
		</div>
	);
}
