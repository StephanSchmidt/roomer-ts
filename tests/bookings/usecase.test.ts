import { describe, it, expect, beforeEach } from "vitest";
import { initTestDatabase } from "../../src/app/database.js";
import { BookingRepository } from "../../src/bookings/repository.js";
import { BookingUsecase } from "../../src/bookings/usecase.js";
import { PodRepository } from "../../src/pods/repository.js";

describe("BookingUsecase", () => {
  let usecase: BookingUsecase;

  beforeEach(() => {
    const db = initTestDatabase();

    // Create a pod so bookings have a valid reference
    const podRepo = new PodRepository(db);
    podRepo.create({ name: "Test Pod" });

    const bookingRepo = new BookingRepository(db);
    usecase = new BookingUsecase(bookingRepo, podRepo);
  });

  it("should create a booking successfully", () => {
    expect(() =>
      usecase.createBooking(1, "2025-01-15", 10, "Standup", "Alice")
    ).not.toThrow();
  });

  it("should detect conflict for same slot", () => {
    usecase.createBooking(1, "2025-01-15", 10, "Standup", "Alice");

    expect(() =>
      usecase.createBooking(1, "2025-01-15", 10, "Duplicate", "Bob")
    ).toThrow("time slot already booked");
  });

  // Documents the known bug: HasConflict only checks exact start_time match,
  // not actual time overlap. A booking at a different hour does not conflict
  // even if the times would actually overlap (e.g., 10:30-11:30 vs 10:00-11:00).
  // The real overlap bug is that HasConflict uses "start_time = ?" instead of
  // "start_time < endTime AND end_time > startTime".

  it("should allow booking at different hour (no conflict)", () => {
    usecase.createBooking(1, "2025-01-15", 10, "Standup", "Alice");

    expect(() =>
      usecase.createBooking(1, "2025-01-15", 14, "Workshop", "Charlie")
    ).not.toThrow();
  });
});
