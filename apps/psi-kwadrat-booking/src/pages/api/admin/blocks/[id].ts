import type { APIRoute } from "astro";
import { deleteBlock } from "@/server/blocks";
import { authenticateAdmin, errorResponse, json } from "@/server/http";

export const DELETE: APIRoute = async ({ request, params }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  try {
    await deleteBlock(String(params.id));
    return json({ ok: true });
  } catch (error) {
    return errorResponse(error, "Nie udało się odblokować terminu.");
  }
};
