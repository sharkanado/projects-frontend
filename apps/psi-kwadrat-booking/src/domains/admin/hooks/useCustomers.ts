import { useCallback, useEffect, useState } from "react";
import {
  adminCancelBooking,
  fetchCustomer,
  fetchCustomers,
} from "@/domains/admin/api";
import type { AdminBooking, AdminCustomer } from "@/domains/admin/types";

function messageOf(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function useCustomers() {
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setCustomers(await fetchCustomers());
    } catch (err) {
      setError(messageOf(err, "Nie udało się wczytać klientów."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { customers, loading, error, reload };
}

export function useCustomer(uid: string) {
  const [customer, setCustomer] = useState<AdminCustomer | null>(null);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCustomer(uid);
      setCustomer(data.customer);
      setBookings(data.bookings);
    } catch (err) {
      setError(messageOf(err, "Nie udało się wczytać klienta."));
    } finally {
      setLoading(false);
    }
  }, [uid]);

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
      // keep the counters on the page in step with the list
      await reload();
      return null;
    } catch (err) {
      return messageOf(err, "Nie udało się anulować rezerwacji.");
    }
  }

  return { customer, bookings, loading, error, reload, cancel };
}
