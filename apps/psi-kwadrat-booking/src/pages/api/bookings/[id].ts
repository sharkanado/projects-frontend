import type { APIRoute } from "astro";
import { cancelBooking } from "@/server/bookings";
import { authenticate, errorResponse, json } from "@/server/http";

export const DELETE: APIRoute = async ({ request, params }) => {
  const user = await authenticate(request);
  if (user instanceof Response) {
    return user;
  }
  try {
    return json({ booking: await cancelBooking(user.uid, String(params.id)) });
  } catch (error) {
    return errorResponse(error, "Nie udało się anulować rezerwacji.");
  }
};
