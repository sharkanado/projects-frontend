import type { APIRoute } from "astro";
import { getDb } from "@/server/firebase";
import { authenticate, json } from "@/server/http";
import type { UserProfile } from "@/server/types";

export const GET: APIRoute = async ({ request }) => {
  const user = await authenticate(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    const doc = await getDb().collection("users").doc(user.uid).get();
    const profile = doc.exists ? (doc.data() as UserProfile) : null;
    return json({ user: { ...user, profile } });
  } catch (error) {
    return json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to load user profile",
      },
      500,
    );
  }
};
