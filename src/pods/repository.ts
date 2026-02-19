import { eq } from "drizzle-orm";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { pods, type Pod, type NewPod } from "./domain.js";

export class PodRepository {
  constructor(private db: BetterSQLite3Database) {}

  findAll(): Pod[] {
    return this.db.select().from(pods).orderBy(pods.id).all();
  }

  create(pod: NewPod): void {
    this.db.insert(pods).values(pod).run();
  }
}
