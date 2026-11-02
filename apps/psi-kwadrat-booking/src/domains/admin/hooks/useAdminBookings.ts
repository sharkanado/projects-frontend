import { useCallback, useEffect, useState } from "react";
import { adminCancelBooking, fetchAdminBookings } from "@/domains/admin/api";
import type { AdminBooking } from "@/domains/admin/types";

function messageOf(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function useAdminBookings(from: string, to: string) {
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setBookings(await fetchAdminBookings(from, to));
    } catch (err) {
      setError(messageOf(err, "Nie udało się wczytać rezerwacji."));
    } finally {
      setLoading(false);
    }
  }, [from, to]);

  useEffect(() => {
    void reload();
  }, [reload]);

  /** Resolves to an error message, or null when the booking was cancelled. */
  async function cancel(id: string): Promise<string | null> {
    try {
      const updated = await adminCancelBooking(id);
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
