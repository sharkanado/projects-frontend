import type {
  AdminBooking,
  AdminCustomer,
  Block,
  NewBlock,
} from "@/domains/admin/types";
import type { CalendarEvent, EventFormValues } from "@/domains/events";
import { apiFetch } from "@/shared/api/client";

export async function fetchAdminBookings(
  from: string,
  to: string,
): Promise<AdminBooking[]> {
  const query = new URLSearchParams({ from, to });
  const { bookings } = await apiFetch<{ bookings: AdminBooking[] }>(
    `/api/admin/bookings?${query}`,
  );
  return bookings;
}

export async function adminCancelBooking(id: string): Promise<AdminBooking> {
  const { booking } = await apiFetch<{ booking: AdminBooking }>(
    `/api/admin/bookings/${encodeURIComponent(id)}`,
    { method: "DELETE" },
  );
  return booking;
}

export async function fetchCustomers(): Promise<AdminCustomer[]> {
  const { customers } = await apiFetch<{ customers: AdminCustomer[] }>(
    "/api/admin/customers",
  );
  return customers;
}

export function fetchCustomer(
  uid: string,
): Promise<{ customer: AdminCustomer; bookings: AdminBooking[] }> {
  return apiFetch(`/api/admin/customers/${encodeURIComponent(uid)}`);
}

export async function fetchBlocks(): Promise<Block[]> {
  const { blocks } = await apiFetch<{ blocks: Block[] }>("/api/admin/blocks");
  return blocks;
}

export async function createBlock(input: NewBlock): Promise<Block> {
  const { block } = await apiFetch<{ block: Block }>("/api/admin/blocks", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return block;
}

export async function deleteBlock(id: string): Promise<void> {
  await apiFetch(`/api/admin/blocks/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function fetchAdminEvents(
  includePast: boolean,
): Promise<CalendarEvent[]> {
  const { events } = await apiFetch<{ events: CalendarEvent[] }>(
    `/api/admin/events${includePast ? "?scope=all" : ""}`,
  );
  return events;
}

export async function saveEvent(
  values: EventFormValues,
  id?: string,
): Promise<CalendarEvent> {
  const { event } = await apiFetch<{ event: CalendarEvent }>(
    id ? `/api/admin/events/${encodeURIComponent(id)}` : "/api/admin/events",
    { method: id ? "PUT" : "POST", body: JSON.stringify(values) },
  );
  return event;
}

export async function deleteEvent(id: string): Promise<void> {
  await apiFetch(`/api/admin/events/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
