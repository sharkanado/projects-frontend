import type { APIRoute } from "astro";
import { adminCancelBooking } from "@/server/bookings";
import { authenticateAdmin, errorResponse, json } from "@/server/http";

export const DELETE: APIRoute = async ({ request, params }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  try {
    return json({ booking: await adminCancelBooking(String(params.id)) });
  } catch (error) {
    return errorResponse(error, "Nie udało się anulować rezerwacji.");
  }
};
