import type { APIRoute } from "astro";
import { isDateKey, validateBooking } from "@/server/bookingRules";
import { createBooking, listUserBookings } from "@/server/bookings";
import { authenticate, errorResponse, json, readJson } from "@/server/http";

export const GET: APIRoute = async ({ request }) => {
  const user = await authenticate(request);
  if (user instanceof Response) {
    return user;
  }
  try {
    return json({ bookings: await listUserBookings(user.uid) });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać rezerwacji.");
  }
};

export const POST: APIRoute = async ({ request }) => {
  const user = await authenticate(request);
  if (user instanceof Response) {
    return user;
  }

  const body = (await readJson(request)) as Record<string, unknown> | null;
  const { date, startHour, endHour } = body ?? {};

  if (!isDateKey(date)) {
    return json({ error: "Nieprawidłowa data." }, 400);
  }
  const input = { date, startHour, endHour } as Parameters<
    typeof validateBooking
  >[0];
  const problem = validateBooking(input);
  if (problem) {
    return json({ error: problem }, 400);
  }

  try {
    return json({ booking: await createBooking(user.uid, input) }, 201);
  } catch (error) {
    return errorResponse(error, "Nie udało się utworzyć rezerwacji.");
  }
};
