import type { APIRoute } from "astro";
import { FieldValue } from "firebase-admin/firestore";
import { getDb } from "@/server/firebase";
import { authenticate, json, readJson } from "@/server/http";
import type { UserProfile } from "@/server/types";

export const POST: APIRoute = async ({ request }) => {
  const user = await authenticate(request);
  if (user instanceof Response) {
    return user;
  }

  const body = (await readJson(request)) as Record<string, unknown> | null;
  const { firstName, lastName, phone, termsAccepted } = body ?? {};

  if (
    typeof firstName !== "string" ||
    typeof lastName !== "string" ||
    typeof phone !== "string" ||
    !firstName.trim() ||
    !lastName.trim() ||
    !phone.trim()
  ) {
    return json({ error: "firstName, lastName, and phone are required" }, 400);
  }
  if (termsAccepted !== true) {
    return json({ error: "The terms must be accepted" }, 400);
  }

  const profile: UserProfile = {
    uid: user.uid,
    email: user.email,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    phone: phone.trim(),
    termsAcceptedAt: FieldValue.serverTimestamp(),
    createdAt: FieldValue.serverTimestamp(),
  };

  try {
    await getDb()
      .collection("users")
      .doc(user.uid)
      .set(profile, { merge: true });
    return json({ profile }, 201);
  } catch (error) {
    return json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create user profile",
      },
      500,
    );
  }
};
