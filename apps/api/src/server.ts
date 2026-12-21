import { serve } from "@hono/node-server";
import { app } from "@/app";
import { apiEnv } from "@/config/env";

const { API_PORT } = apiEnv.parse(process.env);

serve({ fetch: app.fetch, port: API_PORT }, ({ port }) => {
	console.info(`➜  API:       http://localhost:${port}/api`);
	console.info(`➜  Productos: http://localhost:${port}/api/products`);
	console.info(`➜  Scalar:    http://localhost:${port}/api/docs`);
});
