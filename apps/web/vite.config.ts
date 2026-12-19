import { fileURLToPath } from "node:url";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const { API_PORT, WEB_PORT } = loadEnv(
	"development",
	fileURLToPath(new URL("../../", import.meta.url)),
	["API_PORT", "WEB_PORT"],
);
if (!API_PORT) throw new Error("Falta API_PORT en .env");
if (!WEB_PORT) throw new Error("Falta WEB_PORT en .env");
export default defineConfig({
	server: {
		port: Number(WEB_PORT),
		strictPort: true,
		proxy: { "/api": `http://127.0.0.1:${API_PORT}` },
	},
	resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
	plugins: [
		tailwindcss(),
		react(),
		babel({ presets: [reactCompilerPreset()] }),
	],
});
