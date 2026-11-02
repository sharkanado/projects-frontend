import { fromDateKey } from "@/domains/booking/dateUtils";
import type { Booking } from "@/domains/bookings/types";

const LONG_DATE = new Intl.DateTimeFormat("pl-PL", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function formatBookingDate(dateKey: string): string {
  return LONG_DATE.format(fromDateKey(dateKey));
}

const pad = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

/** endHour is inclusive, so the booking ends at the start of the next hour. */
export function formatTimeRange(startHour: number, endHour: number): string {
  return `${pad(startHour)} – ${pad(endHour + 1)}`;
}

export function formatHoursCount(hours: number): string {
  if (hours === 1) {
    return "1 godzina";
  }
  const lastTwo = hours % 100;
  const last = hours % 10;
  const few = last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14);
  return `${hours} ${few ? "godziny" : "godzin"}`;
}

export function formatPrice(amount: number): string {
  return `${amount} zł`;
}

/** Start of the booking as a Date in the viewer's time zone. */
function startOf(booking: Booking): Date {
  const day = fromDateKey(booking.date);
  day.setHours(booking.startHour, 0, 0, 0);
  return day;
}

function endOf(booking: Booking): Date {
  const day = fromDateKey(booking.date);
  day.setHours(booking.endHour + 1, 0, 0, 0);
  return day;
}

export function hasStarted(booking: Booking, now: Date = new Date()): boolean {
  return startOf(booking).getTime() <= now.getTime();
}

export function hasEnded(booking: Booking, now: Date = new Date()): boolean {
  return endOf(booking).getTime() <= now.getTime();
}

/** Confirmed and not finished yet (includes a booking that is in progress). */
export function isUpcoming(booking: Booking, now: Date = new Date()): boolean {
  return booking.status === "confirmed" && !hasEnded(booking, now);
}

export function canCancel(booking: Booking, now: Date = new Date()): boolean {
  return booking.status === "confirmed" && !hasStarted(booking, now);
}
