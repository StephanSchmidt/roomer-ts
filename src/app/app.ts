import { Hono } from "hono";
import { logger } from "hono/logger";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { registerBookingRoutes } from "../bookings/routes.js";
import { registerPodRoutes } from "../pods/routes.js";

export function createApp(db: BetterSQLite3Database): Hono {
  const app = new Hono();

  app.use("*", logger());

  registerPodRoutes(app, db);
  registerBookingRoutes(app, db);

  return app;
}
