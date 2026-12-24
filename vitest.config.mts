import { defineConfig } from "vitest/config";
export default defineConfig({
	resolve: { tsconfigPaths: true },
	test: {
		include: [
			"apps/*/src/**/*.test.{ts,tsx}",
			"packages/*/src/**/*.test.{ts,tsx}",
		],
	},
});
