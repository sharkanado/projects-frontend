// Business rules for bookings. Keep in sync with the web app (domains/site/config.ts).
export const OPENING_HOUR = 6; // first bookable hour, 06:00
export const LAST_HOUR = 23; // last bookable hour, 23:00-24:00
export const BOOKING_WINDOW_DAYS = 30;
export const PRICE_PER_HOUR = 60; // zł
export const TIME_ZONE = "Europe/Warsaw";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function parseDateKey(dateKey: string): [number, number, number] {
  const [y = 0, m = 1, d = 1] = dateKey.split("-").map(Number);
  return [y, m, d];
}

export function isDateKey(value: unknown): value is string {
  if (typeof value !== "string" || !DATE_RE.test(value)) {
    return false;
  }
  const [y, m, d] = parseDateKey(value);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

export function hourKey(hour: number): string {
  return String(hour).padStart(2, "0");
}

export function dayNumber(dateKey: string): number {
  const [y, m, d] = parseDateKey(dateKey);
  return Math.round(Date.UTC(y, m - 1, d) / 86_400_000);
}

export function shiftDate(dateKey: string, days: number): string {
  const [y, m, d] = parseDateKey(dateKey);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Current date (YYYY-MM-DD) and hour in the business time zone. */
export function nowInBusinessZone(now: Date = new Date()): {
  date: string;
  hour: number;
} {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    hour: Number(get("hour")),
  };
}

export type BookingInput = { date: string; startHour: number; endHour: number };

/** Returns an error message (Polish, shown to the user) or null if valid. */
export function validateBooking(
  input: BookingInput,
  now: Date = new Date(),
): string | null {
  const { date, startHour, endHour } = input;

  if (!isDateKey(date)) {
    return "Nieprawidłowa data.";
  }
  if (
    !Number.isInteger(startHour) ||
    !Number.isInteger(endHour) ||
    startHour < OPENING_HOUR ||
    endHour > LAST_HOUR ||
    startHour > endHour
  ) {
    return `Wybierz godziny między ${hourKey(OPENING_HOUR)}:00 a ${LAST_HOUR + 1}:00.`;
  }

  const today = nowInBusinessZone(now);
  const daysAhead = dayNumber(date) - dayNumber(today.date);

  if (daysAhead < 0 || (daysAhead === 0 && startHour <= today.hour)) {
    return "Nie można zarezerwować terminu z przeszłości.";
  }
  if (daysAhead > BOOKING_WINDOW_DAYS - 1) {
    return `Rezerwować można do ${BOOKING_WINDOW_DAYS} dni naprzód.`;
  }
  return null;
}
