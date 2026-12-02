// server.js — entry point. Vanilla Node http; tidak ada framework.
import http from "node:http";
import { env, validateEnv } from "./config/env.js";
import { handle } from "./app.js";

const problems = validateEnv();
if (problems.length) {
  // eslint-disable-next-line no-console
  console.warn("[config] Peringatan environment:\n - " + problems.join("\n - "));
}
if (!env.dbEnabled) {
  // eslint-disable-next-line no-console
  console.warn("[config] DATABASE_URL belum diatur. Halaman publik jalan; fitur DB butuh NeonDB.");
}

const server = http.createServer((req, res) => { handle(req, res); });

server.listen(env.PORT, env.HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`SIMOM fullstack vanilla · http://${env.HOST}:${env.PORT} · NODE_ENV=${env.NODE_ENV}`);
});

function shutdown() { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); }
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
