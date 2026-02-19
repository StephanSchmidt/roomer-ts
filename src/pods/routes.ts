import { Hono } from "hono";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { PodRepository } from "./repository.js";
import { PodUsecase } from "./usecase.js";
import { PodHandler } from "./handler.js";

export function registerPodRoutes(
  app: Hono,
  db: BetterSQLite3Database
): void {
  const repo = new PodRepository(db);
  const usecase = new PodUsecase(repo);
  const handler = new PodHandler(usecase);

  app.get("/pods", handler.listPods);
  app.post("/pods", handler.createPod);
}
