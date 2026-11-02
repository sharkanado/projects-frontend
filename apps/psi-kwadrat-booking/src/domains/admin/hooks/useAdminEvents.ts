import { useCallback, useEffect, useState } from "react";
import { deleteEvent, fetchAdminEvents } from "@/domains/admin/api";
import type { CalendarEvent } from "@/domains/events";

export function useAdminEvents(includePast: boolean) {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setError(null);
    try {
      setEvents(await fetchAdminEvents(includePast));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Nie udało się wczytać wydarzeń.",
      );
    } finally {
      setLoading(false);
    }
  }, [includePast]);

  useEffect(() => {
    void reload();
  }, [reload]);

  /** Resolves to an error message, or null when the event was deleted. */
  async function remove(id: string): Promise<string | null> {
    try {
      await deleteEvent(id);
      setEvents((current) => current.filter((event) => event.id !== id));
      return null;
    } catch (err) {
      return err instanceof Error
        ? err.message
        : "Nie udało się usunąć wydarzenia.";
    }
  }

  return { events, loading, error, reload, remove };
}
