import { useCallback, useEffect, useState } from "react";
import { fetchAvailability } from "@/domains/bookings/api";

/** Booked hours by date (YYYY-MM-DD) for the bookable window. */
export function useAvailability() {
  const [taken, setTaken] = useState<Record<string, ReadonlySet<number>>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchAvailability();
      setTaken(
        Object.fromEntries(
          Object.entries(data.taken).map(([date, hours]) => [
            date,
            new Set(hours),
          ]),
        ),
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Nie udało się sprawdzić wolnych godzin.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { taken, loading, error, reload };
}
