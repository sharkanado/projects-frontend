import type { APIRoute } from "astro";
import { nowInBusinessZone } from "@/server/bookingRules";
import { listEvents } from "@/server/events";
import { errorResponse, json, requireFirebase } from "@/server/http";

// Upcoming Kalendarium events. Public: contains no personal data.
export const GET: APIRoute = async () => {
  const unavailable = requireFirebase();
  if (unavailable) {
    return unavailable;
  }
  try {
    return json({ events: await listEvents(nowInBusinessZone().date) });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać wydarzeń.");
  }
};
