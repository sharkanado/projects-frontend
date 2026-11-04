import type { APIRoute } from "astro";
import {
  BOOKING_WINDOW_DAYS,
  nowInBusinessZone,
  shiftDate,
} from "@/server/bookingRules";
import { getTakenHours } from "@/server/bookings";
import { errorResponse, json, requireFirebase } from "@/server/http";

// Booked hours for the bookable window. Public: contains no personal data.
export const GET: APIRoute = async () => {
  const unavailable = requireFirebase();
  if (unavailable) {
    return unavailable;
  }

  const from = nowInBusinessZone().date;
  const to = shiftDate(from, BOOKING_WINDOW_DAYS - 1);

  try {
    return json({ from, to, taken: await getTakenHours(from, to) });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać dostępności.");
  }
};
