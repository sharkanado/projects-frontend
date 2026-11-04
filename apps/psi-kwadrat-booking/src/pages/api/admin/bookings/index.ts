import type { APIRoute } from "astro";
import {
  dayNumber,
  isDateKey,
  nowInBusinessZone,
  shiftDate,
} from "@/server/bookingRules";
import { listAllBookings } from "@/server/bookings";
import { authenticateAdmin, errorResponse, json } from "@/server/http";

const MAX_RANGE_DAYS = 366;

// All bookings in [from, to] (defaults: today .. +60 days), with customer data.
export const GET: APIRoute = async ({ request, url }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }

  const today = nowInBusinessZone().date;
  const from = url.searchParams.get("from") ?? today;
  const to = url.searchParams.get("to") ?? shiftDate(today, 60);

  if (!isDateKey(from) || !isDateKey(to) || to < from) {
    return json({ error: "Nieprawidłowy zakres dat." }, 400);
  }
  if (dayNumber(to) - dayNumber(from) > MAX_RANGE_DAYS) {
    return json({ error: "Zakres dat jest zbyt duży." }, 400);
  }

  try {
    return json({ bookings: await listAllBookings(from, to) });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać rezerwacji.");
  }
};
