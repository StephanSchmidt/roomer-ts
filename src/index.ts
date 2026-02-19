import { serve } from "@hono/node-server";
import { initDatabase } from "./app/database.js";
import { createApp } from "./app/app.js";
import * as path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.resolve(__dirname, "..", "migrations");

const db = initDatabase("roomer.db", migrationsDir);
const app = createApp(db);

console.log("Roomer started — http://localhost:8080");

serve({
  fetch: app.fetch,
  port: 8080,
});
