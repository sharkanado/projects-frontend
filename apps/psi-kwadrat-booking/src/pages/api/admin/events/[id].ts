import type { APIRoute } from "astro";
import { parseEventInput } from "@/server/eventRules";
import { deleteEvent, updateEvent } from "@/server/events";
import {
  authenticateAdmin,
  errorResponse,
  json,
  readJson,
} from "@/server/http";

export const PUT: APIRoute = async ({ request, params }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  const parsed = parseEventInput(await readJson(request));
  if (!parsed.ok) {
    return json({ error: parsed.error }, 400);
  }
  try {
    return json({ event: await updateEvent(String(params.id), parsed.value) });
  } catch (error) {
    return errorResponse(error, "Nie udało się zapisać wydarzenia.");
  }
};

export const DELETE: APIRoute = async ({ request, params }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  try {
    await deleteEvent(String(params.id));
    return json({ ok: true });
  } catch (error) {
    return errorResponse(error, "Nie udało się usunąć wydarzenia.");
  }
};
