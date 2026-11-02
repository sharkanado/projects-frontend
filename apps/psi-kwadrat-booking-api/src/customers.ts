import type { Timestamp } from "firebase-admin/firestore";
import { dayNumber, nowInBusinessZone } from "./bookingRules.js";
import {
  bookings,
  toAdminBookings,
  type AdminBooking,
  type Customer,
} from "./bookings.js";
import { getDb } from "./firebase.js";

export type CustomerStats = {
  total: number; // confirmed bookings, past and future
  upcoming: number; // confirmed and not finished yet
  cancelled: number;
  lastBookingDate: string | null; // latest date of a confirmed booking
};

export type AdminCustomer = Customer & {
  uid: string;
  createdAt: string | null;
  stats: CustomerStats;
};

export class CustomerNotFoundError extends Error {
  constructor() {
    super("Nie znaleziono klienta.");
  }
}

const EMPTY_STATS: CustomerStats = {
  total: 0,
  upcoming: 0,
  cancelled: 0,
  lastBookingDate: null,
};

function toIso(value: unknown): string | null {
  return value && typeof (value as Timestamp).toDate === "function"
    ? (value as Timestamp).toDate().toISOString()
    : null;
}

function toCustomer(
  uid: string,
  data: FirebaseFirestore.DocumentData,
  stats: CustomerStats,
): AdminCustomer {
  const name = `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();
  return {
    uid,
    name: name || "(brak imienia)",
    phone: data.phone ?? null,
    email: data.email ?? null,
    createdAt: toIso(data.createdAt),
    stats,
  };
}

/**
 * Every registered customer with booking counts. Reads all users and (only
 * the few fields needed from) all bookings, which is fine at this size; switch
 * to per-user counters if the salka ever has thousands of customers.
 */
export async function listCustomers(
  now: Date = new Date(),
): Promise<AdminCustomer[]> {
  const today = nowInBusinessZone(now);
  const [users, bookingDocs] = await Promise.all([
    getDb().collection("users").get(),
    bookings().select("uid", "date", "endHour", "status").get(),
  ]);

  const stats = new Map<string, CustomerStats>();
  for (const doc of bookingDocs.docs) {
    const b = doc.data();
    const current = { ...(stats.get(b.uid) ?? EMPTY_STATS) };

    if (b.status === "cancelled") {
      current.cancelled += 1;
    } else {
      current.total += 1;
      const daysAhead = dayNumber(b.date) - dayNumber(today.date);
      if (daysAhead > 0 || (daysAhead === 0 && today.hour <= b.endHour)) {
        current.upcoming += 1;
      }
      if (!current.lastBookingDate || b.date > current.lastBookingDate) {
        current.lastBookingDate = b.date;
      }
    }
    stats.set(b.uid, current);
  }

  return users.docs
    .map((doc) =>
      toCustomer(doc.id, doc.data(), stats.get(doc.id) ?? EMPTY_STATS),
    )
    .sort((a, b) => a.name.localeCompare(b.name, "pl"));
}

/** One customer and all of their bookings (any status), soonest first. */
export async function getCustomerWithBookings(
  uid: string,
  now: Date = new Date(),
): Promise<{ customer: AdminCustomer; bookings: AdminBooking[] }> {
  const snap = await getDb().collection("users").doc(uid).get();
  const data = snap.data();
  if (!snap.exists || !data) {
    throw new CustomerNotFoundError();
  }

  const bookingSnap = await bookings().where("uid", "==", uid).get();
  const list = await toAdminBookings(bookingSnap.docs);

  const today = nowInBusinessZone(now);
  const stats = { ...EMPTY_STATS };
  for (const b of list) {
    if (b.status === "cancelled") {
      stats.cancelled += 1;
      continue;
    }
    stats.total += 1;
    const daysAhead = dayNumber(b.date) - dayNumber(today.date);
    if (daysAhead > 0 || (daysAhead === 0 && today.hour <= b.endHour)) {
      stats.upcoming += 1;
    }
    if (!stats.lastBookingDate || b.date > stats.lastBookingDate) {
      stats.lastBookingDate = b.date;
    }
  }

  return { customer: toCustomer(uid, data, stats), bookings: list };
}
