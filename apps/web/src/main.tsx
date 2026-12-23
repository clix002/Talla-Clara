import { invariant } from "es-toolkit";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/index.css";
import App from "@/App";

const root = document.getElementById("root");
invariant(root, "Falta el elemento raíz");
createRoot(root).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
