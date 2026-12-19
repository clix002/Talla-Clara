import { serve } from "@hono/node-server";
import { app } from "./app.js";
import { apiEnv } from "./config/env.js";

const { API_PORT } = apiEnv.parse(process.env);

serve({ fetch: app.fetch, port: API_PORT }, ({ port }) => {
	console.info(`➜  API:       http://localhost:${port}/api`);
	console.info(`➜  Contador:  http://localhost:${port}/api/counter`);
	console.info(`➜  Scalar:    http://localhost:${port}/api/docs`);
});
