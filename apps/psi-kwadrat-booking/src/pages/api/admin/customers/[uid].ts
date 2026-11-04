import type { APIRoute } from "astro";
import { getCustomerWithBookings } from "@/server/customers";
import { authenticateAdmin, errorResponse, json } from "@/server/http";

export const GET: APIRoute = async ({ request, params }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  try {
    return json(await getCustomerWithBookings(String(params.uid)));
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać klienta.");
  }
};
