import type { Context } from "hono";
import type { BookingUsecase } from "./usecase.js";
import * as templates from "./templates.js";

export class BookingHandler {
  constructor(private usecase: BookingUsecase) {}

  showGrid = (c: Context) => {
    let dateStr = c.req.query("date") || "";
    let date: Date;

    if (dateStr) {
      date = new Date(dateStr + "T00:00:00Z");
      if (isNaN(date.getTime())) {
        date = new Date();
        dateStr = formatToday();
      }
    } else {
      date = new Date();
      dateStr = formatToday();
      date = new Date(dateStr + "T00:00:00Z");
    }

    const grid = this.usecase.buildGrid(date);
    return c.html(templates.grid(grid));
  };

  showForm = (c: Context) => {
    const podId = Number(c.req.query("pod_id") || "0");
    const hour = Number(c.req.query("hour") || "0");
    const dateStr = c.req.query("date") || "";
    return c.html(templates.bookingForm(podId, hour, dateStr));
  };

  createBooking = async (c: Context) => {
    const body = await c.req.parseBody();
    const podId = Number(body["pod_id"]);
    const hour = Number(body["hour"]);
    const dateStr = String(body["date"] || "");
    const subject = String(body["subject"] || "");
    const bookerName = String(body["booker_name"] || "");

    try {
      this.usecase.createBooking(podId, dateStr, hour, subject, bookerName);
    } catch (err) {
      return c.text(
        err instanceof Error ? err.message : "unknown error",
        400
      );
    }

    return c.redirect("/?date=" + dateStr, 303);
  };

  cancelBooking = (c: Context) => {
    const id = Number(c.req.param("id"));
    let dateStr = c.req.query("date") || formatToday();

    this.usecase.cancelBooking(id);

    c.header("HX-Redirect", "/?date=" + dateStr);
    return c.body(null, 200);
  };
}

function formatToday(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = (now.getMonth() + 1).toString().padStart(2, "0");
  const d = now.getDate().toString().padStart(2, "0");
  return `${y}-${m}-${d}`;
}
