import { useCallback, useEffect, useState } from "react";
import { cancelBooking, fetchMyBookings } from "@/domains/bookings/api";
import type { Booking } from "@/domains/bookings/types";

function messageOf(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function useMyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBookings(await fetchMyBookings());
    } catch (err) {
      setError(messageOf(err, "Nie udało się wczytać rezerwacji."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  /** Resolves to an error message, or null when the booking was cancelled. */
  async function cancel(id: string): Promise<string | null> {
    try {
      const updated = await cancelBooking(id);
      setBookings((current) =>
        current.map((booking) => (booking.id === id ? updated : booking)),
      );
      return null;
    } catch (err) {
      return messageOf(err, "Nie udało się anulować rezerwacji.");
    }
  }

  return { bookings, loading, error, reload, cancel };
}
