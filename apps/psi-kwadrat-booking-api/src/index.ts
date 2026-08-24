import "dotenv/config";
import cors from "cors";
import express from "express";
import { FieldValue } from "firebase-admin/firestore";
import { getDb, getFirebaseStatus } from "./firebase.js";
import { getAuthedUser, requireAuth } from "./middleware/requireAuth.js";
import type { UserProfile } from "./types.js";

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(
  cors({
    origin: "http://localhost:3002",
  }),
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  const firebase = getFirebaseStatus();

  res.json({
    ok: true,
    service: "psi-kwadrat-booking-api",
    firebase,
  });
});

app.get("/api/me", requireAuth, async (_req, res) => {
  const user = getAuthedUser(res);

  try {
    const doc = await getDb().collection("users").doc(user.uid).get();
    const profile = doc.exists ? (doc.data() as UserProfile) : null;

    res.json({ user: { ...user, profile } });
  } catch (error) {
    res.status(500).json({
      error:
        error instanceof Error ? error.message : "Failed to load user profile",
    });
  }
});

app.post("/api/users/register", requireAuth, async (req, res) => {
  const { firstName, lastName, phone } = req.body ?? {};

  if (
    typeof firstName !== "string" ||
    typeof lastName !== "string" ||
    typeof phone !== "string" ||
    !firstName.trim() ||
    !lastName.trim() ||
    !phone.trim()
  ) {
    res.status(400).json({
      error: "firstName, lastName, and phone are required",
    });
    return;
  }

  const user = getAuthedUser(res);
  const profile: UserProfile = {
    uid: user.uid,
    email: user.email,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    phone: phone.trim(),
    createdAt: FieldValue.serverTimestamp(),
  };

  try {
    await getDb()
      .collection("users")
      .doc(user.uid)
      .set(profile, { merge: true });
    res.status(201).json({ profile });
  } catch (error) {
    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : "Failed to create user profile",
    });
  }
});

app.listen(port, () => {
  const firebase = getFirebaseStatus();
  console.log(`psi-kwadrat-booking-api listening on http://localhost:${port}`);
  console.log(
    firebase.configured
      ? `Firebase connected (project: ${firebase.projectId})`
      : `Firebase not configured: ${firebase.error}`,
  );
});
