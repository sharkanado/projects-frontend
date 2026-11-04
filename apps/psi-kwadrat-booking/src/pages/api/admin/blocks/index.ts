import type { APIRoute } from "astro";
import { createBlock, listBlocks } from "@/server/blocks";
import {
  isDateKey,
  nowInBusinessZone,
  validateBlock,
} from "@/server/bookingRules";
import {
  authenticateAdmin,
  errorResponse,
  json,
  readJson,
} from "@/server/http";

const MAX_REASON_LENGTH = 200;

export const GET: APIRoute = async ({ request }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }
  try {
    return json({ blocks: await listBlocks(nowInBusinessZone().date) });
  } catch (error) {
    return errorResponse(error, "Nie udało się pobrać blokad.");
  }
};

export const POST: APIRoute = async ({ request }) => {
  const admin = await authenticateAdmin(request);
  if (admin instanceof Response) {
    return admin;
  }

  const body = (await readJson(request)) as Record<string, unknown> | null;
  const { date, startHour, endHour } = body ?? {};
  const reason = typeof body?.reason === "string" ? body.reason.trim() : "";

  if (!isDateKey(date)) {
    return json({ error: "Nieprawidłowa data." }, 400);
  }
  const input = { date, startHour, endHour } as Parameters<
    typeof validateBlock
  >[0];
  const problem = validateBlock(input);
  if (problem) {
    return json({ error: problem }, 400);
  }
  if (reason.length > MAX_REASON_LENGTH) {
    return json({ error: "Powód jest zbyt długi." }, 400);
  }

  try {
    const block = await createBlock(admin.uid, { ...input, reason });
    return json({ block }, 201);
  } catch (error) {
    return errorResponse(error, "Nie udało się zablokować terminu.");
  }
};
