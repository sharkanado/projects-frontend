import type { CalendarEvent } from "@/domains/events/types";
import { apiFetch } from "@/shared/api/client";

/** Upcoming events, soonest first. Public: works without logging in. */
export async function fetchUpcomingEvents(): Promise<CalendarEvent[]> {
  const { events } = await apiFetch<{ events: CalendarEvent[] }>("/api/events");
  return events;
}
