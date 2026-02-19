import { eq, and, gte, lt, inArray, sql } from "drizzle-orm";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { bookings, type Booking, type NewBooking } from "./domain.js";

export class BookingRepository {
  constructor(private db: BetterSQLite3Database) {}

  findByDateAndPods(date: Date, podIds: number[]): Booking[] {
    if (podIds.length === 0) return [];

    const startOfDay = new Date(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    );
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);

    return this.db
      .select()
      .from(bookings)
      .where(
        and(
          inArray(bookings.podId, podIds),
          gte(bookings.startTime, startOfDay.toISOString()),
          lt(bookings.startTime, endOfDay.toISOString())
        )
      )
      .all();
  }

  // BUG: This only checks for exact start_time match, not actual time overlap.
  // A proper check would use: start_time < endTime AND end_time > startTime
  hasConflict(podId: number, startTime: Date, endTime: Date): boolean {
    const result = this.db
      .select({ count: sql<number>`count(*)` })
      .from(bookings)
      .where(
        and(
          eq(bookings.podId, podId),
          eq(bookings.startTime, startTime.toISOString())
        )
      )
      .get();

    return (result?.count ?? 0) > 0;
  }

  create(booking: NewBooking): void {
    this.db.insert(bookings).values(booking).run();
  }

  delete(id: number): void {
    this.db.delete(bookings).where(eq(bookings.id, id)).run();
  }
}
