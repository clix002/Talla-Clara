import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4179";
export default defineConfig({
	testDir: "./tests/e2e",
	use: { baseURL, trace: "retain-on-failure" },
	webServer: {
		command:
			"pnpm --filter @talla-clara/api exec tsx --env-file=../../.env test/e2e-server.ts",
		url: `${baseURL}/api/products`,
		gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
	},
});
