export const idleMotion = "idle";
export const movements = [
	{ id: idleMotion, label: "En reposo" },
	{ id: "walk", label: "Caminar" },
	{ id: "run", label: "Correr" },
] as const;
export type Motion = (typeof movements)[number]["id"];
