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

  it("should allow booking at different hour (no conflict)", () => {
    usecase.createBooking(1, "2025-01-15", 10, "Standup", "Alice");

    expect(() =>
      usecase.createBooking(1, "2025-01-15", 14, "Workshop", "Charlie")
    ).not.toThrow();
  });
});
