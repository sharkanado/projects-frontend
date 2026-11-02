import { FieldValue, type Timestamp } from "firebase-admin/firestore";
import { getDb } from "./firebase.js";
import {
  PRICE_PER_HOUR,
  dayNumber,
  hourKey,
  nowInBusinessZone,
  type BookingInput,
} from "./bookingRules.js";

export type BookingStatus = "confirmed" | "cancelled";

export type CancelledBy = "customer" | "admin";

export type Booking = {
  id: string;
  date: string; // YYYY-MM-DD
  startHour: number;
  endHour: number; // inclusive: endHour 9 means the booking ends at 10:00
  hours: number;
  priceTotal: number;
  status: BookingStatus;
  createdAt: string | null;
  cancelledAt: string | null;
  cancelledBy: CancelledBy | null;
};

export type Customer = {
  name: string;
  phone: string | null;
  email: string | null;
};

export type AdminBooking = Booking & { customer: Customer };

export class SlotTakenError extends Error {
  constructor() {
    super("Ta godzina została właśnie zajęta. Wybierz inną.");
  }
}

export class BookingNotFoundError extends Error {
  constructor() {
    super("Nie znaleziono rezerwacji.");
  }
}

export class CannotCancelError extends Error {}

export const bookings = () => getDb().collection("bookings");
export const slots = () => getDb().collection("slots");

export function slotId(date: string, hour: number): string {
  return `${date}_${hourKey(hour)}`;
}

function toIso(value: unknown): string | null {
  return value && typeof (value as Timestamp).toDate === "function"
    ? (value as Timestamp).toDate().toISOString()
    : null;
}

export function toBooking(
  id: string,
  data: FirebaseFirestore.DocumentData,
): Booking {
  return {
    id,
    date: data.date,
    startHour: data.startHour,
    endHour: data.endHour,
    hours: data.hours,
    priceTotal: data.priceTotal,
    status: data.status,
    createdAt: toIso(data.createdAt),
    cancelledAt: toIso(data.cancelledAt),
    cancelledBy: data.cancelledBy ?? null,
  };
}

/**
 * Creates a booking. Every booked hour is its own `slots/{date}_{HH}` document,
 * created in the same transaction after checking none exists, so two people
 * can never hold the same hour.
 */
export async function createBooking(
  uid: string,
  input: BookingInput,
): Promise<Booking> {
  const { date, startHour, endHour } = input;
  const hours = endHour - startHour + 1;
  const db = getDb();
  const bookingRef = bookings().doc();

  const slotRefs = Array.from({ length: hours }, (_, i) =>
    slots().doc(slotId(date, startHour + i)),
  );

  await db.runTransaction(async (tx) => {
    const existing = await tx.getAll(...slotRefs);
    if (existing.some((snap) => snap.exists)) {
      throw new SlotTakenError();
    }

    tx.set(bookingRef, {
      uid,
      date,
      startHour,
      endHour,
      hours,
      priceTotal: hours * PRICE_PER_HOUR,
      status: "confirmed" satisfies BookingStatus,
      createdAt: FieldValue.serverTimestamp(),
    });
    slotRefs.forEach((ref, i) =>
      tx.set(ref, { bookingId: bookingRef.id, uid, date, hour: startHour + i }),
    );
  });

  const saved = await bookingRef.get();
  return toBooking(bookingRef.id, saved.data() ?? {});
}

export async function listUserBookings(uid: string): Promise<Booking[]> {
  // Single-field filter only (no composite index needed); sorted in memory.
  const snap = await bookings().where("uid", "==", uid).get();
  return snap.docs
    .map((doc) => toBooking(doc.id, doc.data()))
    .sort((a, b) =>
      a.date === b.date ? a.startHour - b.startHour : a.date < b.date ? -1 : 1,
    );
}

/** Cancels a confirmed booking that has not started yet and frees its hours. */
export async function cancelBooking(
  uid: string,
  bookingId: string,
  now: Date = new Date(),
): Promise<Booking> {
  const db = getDb();
  const ref = bookings().doc(bookingId);

  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.data();

    if (!snap.exists || !data || data.uid !== uid) {
      throw new BookingNotFoundError();
    }
    if (data.status !== "confirmed") {
      throw new CannotCancelError("Ta rezerwacja jest już anulowana.");
    }

    const today = nowInBusinessZone(now);
    const daysAhead = dayNumber(data.date) - dayNumber(today.date);
    if (daysAhead < 0 || (daysAhead === 0 && data.startHour <= today.hour)) {
      throw new CannotCancelError(
        "Nie można anulować rezerwacji, która już się rozpoczęła.",
      );
    }

    for (let hour = data.startHour; hour <= data.endHour; hour++) {
      tx.delete(slots().doc(slotId(data.date, hour)));
    }
    tx.update(ref, {
      status: "cancelled" satisfies BookingStatus,
      cancelledAt: FieldValue.serverTimestamp(),
      cancelledBy: "customer" satisfies CancelledBy,
    });
  });

  const updated = await ref.get();
  return toBooking(ref.id, updated.data() ?? {});
}

/** Booked hours per date in [from, to], e.g. { "2026-10-20": [9, 10] }. */
export async function getTakenHours(
  from: string,
  to: string,
): Promise<Record<string, number[]>> {
  const snap = await slots()
    .where("date", ">=", from)
    .where("date", "<=", to)
    .get();

  const result: Record<string, number[]> = {};
  for (const doc of snap.docs) {
    const { date, hour } = doc.data() as { date: string; hour: number };
    (result[date] ??= []).push(hour);
  }
  for (const hours of Object.values(result)) {
    hours.sort((a, b) => a - b);
  }
  return result;
}

/** Customer details for the admin views, looked up from users/{uid}. */
async function loadCustomers(uids: string[]): Promise<Map<string, Customer>> {
  const result = new Map<string, Customer>();
  const unique = [...new Set(uids)];
  if (unique.length === 0) {
    return result;
  }
  const snaps = await getDb().getAll(
    ...unique.map((uid) => getDb().collection("users").doc(uid)),
  );
  snaps.forEach((snap, index) => {
    const uid = unique[index] ?? "";
    const data = snap.data();
    const name = data
      ? `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim()
      : "";
    result.set(uid, {
      name: name || "(brak danych klienta)",
      phone: data?.phone ?? null,
      email: data?.email ?? null,
    });
  });
  return result;
}

const NO_CUSTOMER: Customer = {
  name: "(brak danych klienta)",
  phone: null,
  email: null,
};

export async function toAdminBookings(
  docs: FirebaseFirestore.QueryDocumentSnapshot[],
): Promise<AdminBooking[]> {
  const customers = await loadCustomers(docs.map((doc) => doc.data().uid));
  return docs
    .map((doc) => ({
      ...toBooking(doc.id, doc.data()),
      customer: customers.get(doc.data().uid) ?? NO_CUSTOMER,
    }))
    .sort((a, b) =>
      a.date === b.date ? a.startHour - b.startHour : a.date < b.date ? -1 : 1,
    );
}

/** All bookings (any customer) with a date in [from, to]. */
export async function listAllBookings(
  from: string,
  to: string,
): Promise<AdminBooking[]> {
  const snap = await bookings()
    .where("date", ">=", from)
    .where("date", "<=", to)
    .get();
  return toAdminBookings(snap.docs);
}

export async function getAdminBookingsByIds(
  ids: string[],
): Promise<AdminBooking[]> {
  if (ids.length === 0) {
    return [];
  }
  const snaps = await getDb().getAll(...ids.map((id) => bookings().doc(id)));
  return toAdminBookings(
    snaps.filter(
      (snap) => snap.exists,
    ) as FirebaseFirestore.QueryDocumentSnapshot[],
  );
}

/** Admin cancel: any customer's booking that has not finished yet. */
export async function adminCancelBooking(
  bookingId: string,
  now: Date = new Date(),
): Promise<AdminBooking> {
  const db = getDb();
  const ref = bookings().doc(bookingId);

  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.data();

    if (!snap.exists || !data) {
      throw new BookingNotFoundError();
    }
    if (data.status !== "confirmed") {
      throw new CannotCancelError("Ta rezerwacja jest już anulowana.");
    }

    const today = nowInBusinessZone(now);
    const daysAhead = dayNumber(data.date) - dayNumber(today.date);
    // endHour is inclusive, so the booking is over once the clock passes it
    if (daysAhead < 0 || (daysAhead === 0 && today.hour > data.endHour)) {
      throw new CannotCancelError(
        "Nie można anulować rezerwacji, która już się zakończyła.",
      );
    }

    for (let hour = data.startHour; hour <= data.endHour; hour++) {
      tx.delete(slots().doc(slotId(data.date, hour)));
    }
    tx.update(ref, {
      status: "cancelled" satisfies BookingStatus,
      cancelledAt: FieldValue.serverTimestamp(),
      cancelledBy: "admin" satisfies CancelledBy,
    });
  });

  const [updated] = await getAdminBookingsByIds([bookingId]);
  if (!updated) {
    throw new BookingNotFoundError();
  }
  return updated;
}
