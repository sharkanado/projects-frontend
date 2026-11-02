import { FieldValue, type Timestamp } from "firebase-admin/firestore";
import type { EventInput } from "./eventRules.js";
import { getDb } from "./firebase.js";

/** An entry in the public Kalendarium (seminar, workshop, ...). */
export type CalendarEvent = EventInput & {
  id: string;
  createdAt: string | null;
  updatedAt: string | null;
};

export class EventNotFoundError extends Error {
  constructor() {
    super("Nie znaleziono wydarzenia.");
  }
}

const events = () => getDb().collection("events");

function toIso(value: unknown): string | null {
  return value && typeof (value as Timestamp).toDate === "function"
    ? (value as Timestamp).toDate().toISOString()
    : null;
}

function toEvent(
  id: string,
  data: FirebaseFirestore.DocumentData,
): CalendarEvent {
  return {
    id,
    title: data.title,
    date: data.date,
    time: data.time ?? null,
    location: data.location ?? null,
    description: data.description ?? null,
    url: data.url ?? null,
    createdAt: toIso(data.createdAt),
    updatedAt: toIso(data.updatedAt),
  };
}

/** Soonest first; events on the same day by start time (no time = first). */
function byDate(a: CalendarEvent, b: CalendarEvent): number {
  if (a.date !== b.date) {
    return a.date < b.date ? -1 : 1;
  }
  return (a.time ?? "").localeCompare(b.time ?? "");
}

/**
 * Events on or after `fromDate` (public page), or all events when `fromDate`
 * is null (admin "show past"). Single-field filter, sorted in memory.
 */
export async function listEvents(
  fromDate: string | null,
): Promise<CalendarEvent[]> {
  const snap = fromDate
    ? await events().where("date", ">=", fromDate).get()
    : await events().get();
  return snap.docs.map((doc) => toEvent(doc.id, doc.data())).sort(byDate);
}

export async function createEvent(
  adminUid: string,
  input: EventInput,
): Promise<CalendarEvent> {
  const ref = events().doc();
  await ref.set({
    ...input,
    createdBy: adminUid,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return toEvent(ref.id, (await ref.get()).data() ?? {});
}

export async function updateEvent(
  id: string,
  input: EventInput,
): Promise<CalendarEvent> {
  const ref = events().doc(id);
  if (!(await ref.get()).exists) {
    throw new EventNotFoundError();
  }
  await ref.update({ ...input, updatedAt: FieldValue.serverTimestamp() });
  return toEvent(id, (await ref.get()).data() ?? {});
}

export async function deleteEvent(id: string): Promise<void> {
  const ref = events().doc(id);
  if (!(await ref.get()).exists) {
    throw new EventNotFoundError();
  }
  await ref.delete();
}
