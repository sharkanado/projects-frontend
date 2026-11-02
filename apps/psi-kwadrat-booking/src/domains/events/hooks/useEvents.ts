import { useCallback, useEffect, useState } from "react";
import { fetchUpcomingEvents } from "@/domains/events/api";
import type { CalendarEvent } from "@/domains/events/types";

export function useUpcomingEvents() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setEvents(await fetchUpcomingEvents());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Nie udało się wczytać wydarzeń.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { events, loading, error, reload };
}
