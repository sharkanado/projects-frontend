import { apiFetch } from "@/shared/api/client";
import type {
  Availability,
  Booking,
  NewBooking,
} from "@/domains/bookings/types";

export function fetchAvailability(): Promise<Availability> {
  return apiFetch<Availability>("/api/availability");
}

export async function fetchMyBookings(): Promise<Booking[]> {
  const { bookings } = await apiFetch<{ bookings: Booking[] }>("/api/bookings");
  return bookings;
}

export async function createBooking(input: NewBooking): Promise<Booking> {
  const { booking } = await apiFetch<{ booking: Booking }>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return booking;
}

export async function cancelBooking(id: string): Promise<Booking> {
  const { booking } = await apiFetch<{ booking: Booking }>(
    `/api/bookings/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  return booking;
}
