import { Button } from "@talla-clara/ui/components/button";
import {
	Focus,
	Minus,
	Plus,
	RotateCcw,
	RotateCw,
	SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { type Motion, movements } from "../movements";

const actions = [
	{ key: "ArrowLeft", label: "Girar a la izquierda", Icon: RotateCcw },
	{ key: "ArrowRight", label: "Girar a la derecha", Icon: RotateCw },
	{ key: "-", label: "Alejar", Icon: Minus },
	{ key: "+", label: "Acercar", Icon: Plus },
	{ key: "Home", label: "Centrar", Icon: Focus },
] as const;
interface Props {
	motion: Motion;
	onMotion: (motion: Motion) => void;
	onCamera: (key: string) => void;
}
export function ViewerControls({ motion, onMotion, onCamera }: Props) {
	const [open, setOpen] = useState(false);
	return (
		<div className="absolute bottom-3 left-3 z-10 flex max-w-[calc(100%-1.5rem)] flex-col-reverse items-start gap-2 lg:bottom-5 lg:left-5">
			<Button
				variant="secondary"
				aria-expanded={open}
				className="bg-white"
				onClick={() => setOpen(!open)}
			>
				<SlidersHorizontal />
				Vista 3D
			</Button>
			{open && (
				<div className="flex max-w-full flex-col gap-2 rounded-xl bg-white p-2 shadow-sm">
					<div className="flex flex-wrap gap-1">
						{movements.map(({ id, label }) => (
							<Button
								key={id}
								size="sm"
								variant={motion === id ? "default" : "ghost"}
								aria-pressed={motion === id}
								onClick={() => {
									onCamera("Home");
									onMotion(id);
								}}
							>
								{label}
							</Button>
						))}
					</div>
					<div className="flex flex-wrap justify-between">
						{actions.map(({ key, label, Icon }) => (
							<Button
								key={key}
								size="icon"
								variant="ghost"
								aria-label={label}
								title={label}
								onClick={() => onCamera(key)}
							>
								<Icon />
							</Button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
