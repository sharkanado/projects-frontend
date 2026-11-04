import type { AuthedUser } from "./types";
import { getAdminAuth, getFirebaseStatus } from "./firebase";
import {
  BlockConflictError,
  BlockNotFoundError,
  BlockOverlapError,
} from "./blocks";
import { CustomerNotFoundError } from "./customers";
import { EventNotFoundError } from "./events";
import {
  BookingNotFoundError,
  CannotCancelError,
  SlotTakenError,
} from "./bookings";

/** JSON response helper for API routes. */
export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/** Request body as JSON; anything unparsable becomes `null`. */
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

/** Fails with 503 when the Firebase Admin credentials are missing. */
export function requireFirebase(): Response | null {
  const firebase = getFirebaseStatus();
  if (firebase.configured) {
    return null;
  }
  return json({ error: firebase.error ?? "Firebase is not configured" }, 503);
}

/** Valid Firebase ID token in the Authorization header, or an error Response. */
export async function authenticate(
  request: Request,
): Promise<AuthedUser | Response> {
  const unavailable = requireFirebase();
  if (unavailable) {
    return unavailable;
  }

  const header = request.headers.get("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) {
    return json({ error: "Missing Authorization bearer token" }, 401);
  }

  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    return {
      uid: decoded.uid,
      email: decoded.email ?? null,
      admin: decoded.admin === true,
    };
  } catch {
    return json({ error: "Invalid or expired Firebase ID token" }, 401);
  }
}

/** Valid ID token AND the `admin` custom claim. Enforced server-side. */
export async function authenticateAdmin(
  request: Request,
): Promise<AuthedUser | Response> {
  const user = await authenticate(request);
  if (user instanceof Response) {
    return user;
  }
  if (!user.admin) {
    return json({ error: "Brak uprawnień do panelu administratora." }, 403);
  }
  return user;
}

/** Maps domain errors to HTTP responses; anything else is a logged 500. */
export function errorResponse(error: unknown, fallback: string): Response {
  if (error instanceof BlockConflictError) {
    return json({ error: error.message, conflicts: error.conflicts }, 409);
  }
  if (
    error instanceof SlotTakenError ||
    error instanceof CannotCancelError ||
    error instanceof BlockOverlapError
  ) {
    return json({ error: error.message }, 409);
  }
  if (
    error instanceof BookingNotFoundError ||
    error instanceof BlockNotFoundError ||
    error instanceof CustomerNotFoundError ||
    error instanceof EventNotFoundError
  ) {
    return json({ error: error.message }, 404);
  }
  console.error(error);
  return json({ error: fallback }, 500);
}
