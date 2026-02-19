import { layout, escapeHtml } from "../shared/templates.js";
import type { GridData, PodColumn } from "./usecase.js";
import type { Booking } from "./domain.js";

export function grid(data: GridData): string {
  const rows = data.hours
    .map(
      (hour) => `
        <tr>
          <td class="time-col">${hour.toString().padStart(2, "0")}:00</td>
          ${data.pods
            .map(
              (col) => `
              <td id="cell-${col.pod.id}-${hour}">
                ${cellContent(col, hour, data.dateStr)}
              </td>`
            )
            .join("")}
        </tr>`
    )
    .join("");

  const content = `
    <h1>Focus Pod Booker</h1>
    <div class="date-picker">
      <input
        type="date"
        name="date"
        value="${escapeHtml(data.dateStr)}"
        hx-get="/"
        hx-target="body"
        hx-vals="js:{date: event.target.value}"
        hx-trigger="change"
      />
    </div>
    <table>
      <thead>
        <tr>
          <th class="time-col">Time</th>
          ${data.pods.map((col) => `<th>${escapeHtml(col.pod.name)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>`;

  return layout("Focus Pod Booker", content);
}

function cellContent(col: PodColumn, hour: number, dateStr: string): string {
  const booking = col.slots.find((s) => s.hour === hour)?.booking;
  if (booking) {
    return bookedCell(booking);
  }
  return `<span
    class="book-link"
    hx-get="/bookings/form?pod_id=${col.pod.id}&amp;hour=${hour}&amp;date=${escapeHtml(dateStr)}"
    hx-target="#cell-${col.pod.id}-${hour}"
    hx-swap="innerHTML"
  >+ Book</span>`;
}

function bookedCell(booking: Booking): string {
  return `<div class="booked">
    <div class="subject">${escapeHtml(booking.subject)}</div>
    <div class="booker">${escapeHtml(booking.bookerName)}</div>
    <button
      class="cancel-btn"
      hx-delete="/bookings/${booking.id}"
      hx-target="body"
      hx-confirm="Cancel this booking?"
    >Cancel</button>
  </div>`;
}

export function bookingForm(
  podId: number,
  hour: number,
  dateStr: string
): string {
  return `<form
    class="booking-form"
    hx-post="/bookings"
    hx-target="body"
  >
    <input type="hidden" name="pod_id" value="${podId}"/>
    <input type="hidden" name="hour" value="${hour}"/>
    <input type="hidden" name="date" value="${escapeHtml(dateStr)}"/>
    <input type="text" name="subject" placeholder="Subject" required/>
    <input type="text" name="booker_name" placeholder="Your name" required/>
    <button type="submit">Book</button>
  </form>`;
}
