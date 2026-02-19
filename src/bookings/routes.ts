import { Hono } from "hono";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { BookingRepository } from "./repository.js";
import { BookingUsecase } from "./usecase.js";
import { BookingHandler } from "./handler.js";
import { PodRepository } from "../pods/repository.js";

export function registerBookingRoutes(
  app: Hono,
  db: BetterSQLite3Database
): void {
  const bookingRepo = new BookingRepository(db);
  const podRepo = new PodRepository(db);
  const usecase = new BookingUsecase(bookingRepo, podRepo);
  const handler = new BookingHandler(usecase);

  app.get("/", handler.showGrid);
  app.get("/bookings/form", handler.showForm);
  app.post("/bookings", handler.createBooking);
  app.delete("/bookings/:id", handler.cancelBooking);
}
