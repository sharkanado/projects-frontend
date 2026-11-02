import { fromDateKey } from "@/domains/booking/dateUtils";
import type { CalendarEvent } from "@/domains/events/types";

const WEEKDAY = new Intl.DateTimeFormat("pl-PL", { weekday: "short" });
const MONTH_SHORT = new Intl.DateTimeFormat("pl-PL", { month: "short" });
const MONTH_LONG = new Intl.DateTimeFormat("pl-PL", {
  month: "long",
  year: "numeric",
});
const FULL_DATE = new Intl.DateTimeFormat("pl-PL", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function eventDateParts(dateKey: string): {
  weekday: string;
  day: string;
  month: string;
} {
  const date = fromDateKey(dateKey);
  return {
    weekday: WEEKDAY.format(date).replace(".", ""),
    day: String(date.getDate()),
    month: MONTH_SHORT.format(date).replace(".", ""),
  };
}

export function formatEventDate(dateKey: string): string {
  return FULL_DATE.format(fromDateKey(dateKey));
}

/** "listopad 2026" style heading for a YYYY-MM-DD date. */
export function monthHeading(dateKey: string): string {
  const text = MONTH_LONG.format(fromDateKey(dateKey));
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Events (already sorted by date) grouped under month headings. */
export function groupByMonth(
  events: CalendarEvent[],
): { key: string; heading: string; events: CalendarEvent[] }[] {
  const groups: { key: string; heading: string; events: CalendarEvent[] }[] =
    [];
  for (const event of events) {
    const key = event.date.slice(0, 7);
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.events.push(event);
    } else {
      groups.push({ key, heading: monthHeading(event.date), events: [event] });
    }
  }
  return groups;
}

/** Link text: names Facebook when the link is a Facebook address. */
export function eventLinkLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (
      host === "facebook.com" ||
      host.endsWith(".facebook.com") ||
      host === "fb.me" ||
      host === "fb.com"
    ) {
      return "Wydarzenie na Facebooku";
    }
  } catch {
    // fall through to the generic label
  }
  return "Więcej informacji";
}

export function isPast(event: CalendarEvent, now: Date = new Date()): boolean {
  const today = fromDateKey(
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
  );
  return fromDateKey(event.date).getTime() < today.getTime();
}
