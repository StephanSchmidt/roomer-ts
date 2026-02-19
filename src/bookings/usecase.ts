import type { Booking } from "./domain.js";
import type { BookingRepository } from "./repository.js";
import type { Pod } from "../pods/domain.js";
import type { PodRepository } from "../pods/repository.js";

export interface TimeSlot {
  hour: number;
  label: string;
  booking: Booking | null;
}

export interface PodColumn {
  pod: Pod;
  slots: TimeSlot[];
}

export interface GridData {
  date: Date;
  dateStr: string;
  pods: PodColumn[];
  hours: number[];
}

export class BookingUsecase {
  constructor(
    private bookingRepo: BookingRepository,
    private podRepo: PodRepository
  ) {}

  buildGrid(date: Date): GridData {
    const pods = this.podRepo.findAll();
    const podIds = pods.map((p) => p.id);

    let bookingsList: Booking[] = [];
    if (podIds.length > 0) {
      bookingsList = this.bookingRepo.findByDateAndPods(date, podIds);
    }

    // Index bookings by podID+hour
    const bookingMap = new Map<string, Booking>();
    for (const b of bookingsList) {
      const startDate = new Date(b.startTime);
      const key = `${b.podId}-${startDate.getUTCHours()}`;
      bookingMap.set(key, b);
    }

    const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
    const columns: PodColumn[] = pods.map((pod) => ({
      pod,
      slots: hours.map((hour) => ({
        hour,
        label: `${hour.toString().padStart(2, "0")}:00`,
        booking: bookingMap.get(`${pod.id}-${hour}`) ?? null,
      })),
    }));

    return {
      date,
      dateStr: formatDate(date),
      pods: columns,
      hours,
    };
  }

  createBooking(
    podId: number,
    dateStr: string,
    hour: number,
    subject: string,
    bookerName: string
  ): void {
    const d = parseDate(dateStr);
    if (!d) throw new Error("invalid date");

    const startTime = new Date(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), hour, 0, 0)
    );
    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);

    const conflict = this.bookingRepo.hasConflict(podId, startTime, endTime);
    if (conflict) {
      throw new Error("time slot already booked");
    }

    this.bookingRepo.create({
      podId,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      subject,
      bookerName,
    });
  }

  cancelBooking(id: number): void {
    this.bookingRepo.delete(id);
  }
}

function parseDate(s: string): Date | null {
  const match = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [, y, m, d] = match;
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
}

function formatDate(d: Date): string {
  const y = d.getUTCFullYear();
  const m = (d.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = d.getUTCDate().toString().padStart(2, "0");
  return `${y}-${m}-${day}`;
}
