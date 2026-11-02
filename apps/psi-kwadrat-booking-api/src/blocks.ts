import { FieldValue, type Timestamp } from "firebase-admin/firestore";
import {
  getAdminBookingsByIds,
  slotId,
  slots,
  type AdminBooking,
} from "./bookings.js";
import { getDb } from "./firebase.js";
import type { BookingInput } from "./bookingRules.js";

/** A period the salka is unavailable (holiday, maintenance, private use...). */
export type Block = {
  id: string;
  date: string; // YYYY-MM-DD
  startHour: number;
  endHour: number; // inclusive
  hours: number;
  reason: string;
  createdAt: string | null;
};

export type NewBlock = BookingInput & { reason: string };

/** The period overlaps existing bookings; they must be cancelled first. */
export class BlockConflictError extends Error {
  conflicts: AdminBooking[];
  constructor(conflicts: AdminBooking[]) {
    super(
      conflicts.length === 1
        ? "W tym czasie jest już rezerwacja. Najpierw ją anuluj."
        : `W tym czasie są już rezerwacje (${conflicts.length}). Najpierw je anuluj.`,
    );
    this.conflicts = conflicts;
  }
}

/** The period overlaps another block. */
export class BlockOverlapError extends Error {
  constructor() {
    super("Ten termin jest już zablokowany.");
  }
}

export class BlockNotFoundError extends Error {
  constructor() {
    super("Nie znaleziono blokady.");
  }
}

class OccupiedSlots extends Error {
  bookingIds: string[];
  constructor(bookingIds: string[]) {
    super("occupied");
    this.bookingIds = bookingIds;
  }
}

const blocks = () => getDb().collection("blocks");

function toIso(value: unknown): string | null {
  return value && typeof (value as Timestamp).toDate === "function"
    ? (value as Timestamp).toDate().toISOString()
    : null;
}

function toBlock(id: string, data: FirebaseFirestore.DocumentData): Block {
  return {
    id,
    date: data.date,
    startHour: data.startHour,
    endHour: data.endHour,
    hours: data.endHour - data.startHour + 1,
    reason: data.reason ?? "",
    createdAt: toIso(data.createdAt),
  };
}

/**
 * Blocks hours by taking the same per-hour slot documents a booking would, in
 * one transaction. Customers therefore cannot book them, and a block can never
 * silently overwrite an existing booking.
 */
export async function createBlock(
  adminUid: string,
  input: NewBlock,
): Promise<Block> {
  const { date, startHour, endHour, reason } = input;
  const ref = blocks().doc();
  const slotRefs = Array.from({ length: endHour - startHour + 1 }, (_, i) =>
    slots().doc(slotId(date, startHour + i)),
  );

  try {
    await getDb().runTransaction(async (tx) => {
      const existing = (await tx.getAll(...slotRefs)).filter((s) => s.exists);
      if (existing.length > 0) {
        const bookingIds = existing
          .map((snap) => snap.data()?.bookingId as string | undefined)
          .filter((id): id is string => Boolean(id));
        throw new OccupiedSlots([...new Set(bookingIds)]);
      }

      tx.set(ref, {
        date,
        startHour,
        endHour,
        reason,
        createdBy: adminUid,
        createdAt: FieldValue.serverTimestamp(),
      });
      slotRefs.forEach((slotRef, i) =>
        tx.set(slotRef, {
          type: "block",
          blockId: ref.id,
          date,
          hour: startHour + i,
        }),
      );
    });
  } catch (error) {
    if (error instanceof OccupiedSlots) {
      if (error.bookingIds.length > 0) {
        throw new BlockConflictError(
          await getAdminBookingsByIds(error.bookingIds),
        );
      }
      throw new BlockOverlapError();
    }
    throw error;
  }

  const saved = await ref.get();
  return toBlock(ref.id, saved.data() ?? {});
}

/** Blocks on or after `fromDate`, soonest first. */
export async function listBlocks(fromDate: string): Promise<Block[]> {
  const snap = await blocks().where("date", ">=", fromDate).get();
  return snap.docs
    .map((doc) => toBlock(doc.id, doc.data()))
    .sort((a, b) =>
      a.date === b.date ? a.startHour - b.startHour : a.date < b.date ? -1 : 1,
    );
}

export async function deleteBlock(id: string): Promise<void> {
  const ref = blocks().doc(id);

  await getDb().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const data = snap.data();
    if (!snap.exists || !data) {
      throw new BlockNotFoundError();
    }

    const slotRefs = Array.from(
      { length: data.endHour - data.startHour + 1 },
      (_, i) => slots().doc(slotId(data.date, data.startHour + i)),
    );
    const slotSnaps = await tx.getAll(...slotRefs);
    slotSnaps.forEach((slot) => {
      // only free hours that belong to this block
      if (slot.exists && slot.data()?.blockId === id) {
        tx.delete(slot.ref);
      }
    });
    tx.delete(ref);
  });
}
