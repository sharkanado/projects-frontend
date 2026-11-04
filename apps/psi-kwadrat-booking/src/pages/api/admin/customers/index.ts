import type { APIRoute } from "astro";
import { listCustomers } from "@/server/customers";
import { authenticateAdmin, errorResponse, json } from "@/server/http";

export const GET: APIRoute = async ({ request }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  try {
    return json({ customers: await listCustomers() });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać klientów.");
  }
};
