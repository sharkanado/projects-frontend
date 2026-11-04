import type { APIRoute } from "astro";
import { nowInBusinessZone } from "@/server/bookingRules";
import { parseEventInput } from "@/server/eventRules";
import { createEvent, listEvents } from "@/server/events";
import {
  authenticateAdmin,
  errorResponse,
  json,
  readJson,
} from "@/server/http";

// Kalendarium. `?scope=all` includes past events, otherwise upcoming only.
export const GET: APIRoute = async ({ request, url }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  const from =
    url.searchParams.get("scope") === "all" ? null : nowInBusinessZone().date;
  try {
    return json({ events: await listEvents(from) });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać wydarzeń.");
  }
};

export const POST: APIRoute = async ({ request }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  const parsed = parseEventInput(await readJson(request));
  if (!parsed.ok) {
    return json({ error: parsed.error }, 400);
  }
  try {
    return json({ event: await createEvent(admin.uid, parsed.value) }, 201);
  } catch (error) {
    return errorResponse(error, "Nie udało się dodać wydarzenia.");
  }
};
