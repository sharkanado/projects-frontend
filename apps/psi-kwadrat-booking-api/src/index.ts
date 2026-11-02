import "dotenv/config";
import cors from "cors";
import express from "express";
import { FieldValue } from "firebase-admin/firestore";
import { getDb, getFirebaseStatus } from "./firebase.js";
import { getAuthedUser, requireAuth } from "./middleware/requireAuth.js";
import {
  BookingNotFoundError,
  CannotCancelError,
  SlotTakenError,
  cancelBooking,
  createBooking,
  getTakenHours,
  listUserBookings,
} from "./bookings.js";
import {
  BOOKING_WINDOW_DAYS,
  isDateKey,
  nowInBusinessZone,
  shiftDate,
  validateBooking,
} from "./bookingRules.js";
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

function fail(res: express.Response, error: unknown, fallback: string) {
  if (error instanceof SlotTakenError) {
    res.status(409).json({ error: error.message });
  } else if (error instanceof BookingNotFoundError) {
    res.status(404).json({ error: error.message });
  } else if (error instanceof CannotCancelError) {
    res.status(409).json({ error: error.message });
  } else {
    console.error(error);
    res.status(500).json({ error: fallback });
  }
}

// Booked hours for the bookable window. Public: contains no personal data.
app.get("/api/availability", async (_req, res) => {
  const firebase = getFirebaseStatus();
  if (!firebase.configured) {
    res
      .status(503)
      .json({ error: firebase.error ?? "Firebase is not configured" });
    return;
  }

  const from = nowInBusinessZone().date;
  const to = shiftDate(from, BOOKING_WINDOW_DAYS - 1);

  try {
    res.json({ from, to, taken: await getTakenHours(from, to) });
  } catch (error) {
    fail(res, error, "Nie udało się pobrać dostępności.");
  }
});

app.get("/api/bookings", requireAuth, async (_req, res) => {
  const user = getAuthedUser(res);
  try {
    res.json({ bookings: await listUserBookings(user.uid) });
  } catch (error) {
    fail(res, error, "Nie udało się pobrać rezerwacji.");
  }
});

app.post("/api/bookings", requireAuth, async (req, res) => {
  const { date, startHour, endHour } = req.body ?? {};
  const input = { date, startHour, endHour };

  if (!isDateKey(date)) {
    res.status(400).json({ error: "Nieprawidłowa data." });
    return;
  }
  const problem = validateBooking(input);
  if (problem) {
    res.status(400).json({ error: problem });
    return;
  }

  const user = getAuthedUser(res);
  try {
    res.status(201).json({ booking: await createBooking(user.uid, input) });
  } catch (error) {
    fail(res, error, "Nie udało się utworzyć rezerwacji.");
  }
});

app.delete("/api/bookings/:id", requireAuth, async (req, res) => {
  const user = getAuthedUser(res);
  try {
    res.json({ booking: await cancelBooking(user.uid, String(req.params.id)) });
  } catch (error) {
    fail(res, error, "Nie udało się anulować rezerwacji.");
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
