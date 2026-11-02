import { Router } from "express";
import { createBlock, deleteBlock, listBlocks } from "./blocks.js";
import { adminCancelBooking, listAllBookings } from "./bookings.js";
import {
  dayNumber,
  isDateKey,
  nowInBusinessZone,
  shiftDate,
  validateBlock,
} from "./bookingRules.js";
import { parseEventInput } from "./eventRules.js";
import { createEvent, deleteEvent, listEvents, updateEvent } from "./events.js";
import { getCustomerWithBookings, listCustomers } from "./customers.js";
import { sendError } from "./httpErrors.js";
import { getAuthedUser } from "./middleware/requireAuth.js";
import { requireAdmin } from "./middleware/requireAdmin.js";

const MAX_RANGE_DAYS = 366;
const MAX_REASON_LENGTH = 200;

export const adminRouter = Router();
adminRouter.use(...requireAdmin);

// All bookings in [from, to] (defaults: today .. +60 days), with customer data.
adminRouter.get("/bookings", async (req, res) => {
  const today = nowInBusinessZone().date;
  const from = typeof req.query.from === "string" ? req.query.from : today;
  const to =
    typeof req.query.to === "string" ? req.query.to : shiftDate(today, 60);

  if (!isDateKey(from) || !isDateKey(to) || to < from) {
    res.status(400).json({ error: "Nieprawidłowy zakres dat." });
    return;
  }
  if (dayNumber(to) - dayNumber(from) > MAX_RANGE_DAYS) {
    res.status(400).json({ error: "Zakres dat jest zbyt duży." });
    return;
  }

  try {
    res.json({ bookings: await listAllBookings(from, to) });
  } catch (error) {
    sendError(res, error, "Nie udało się pobrać rezerwacji.");
  }
});

adminRouter.delete("/bookings/:id", async (req, res) => {
  try {
    res.json({ booking: await adminCancelBooking(String(req.params.id)) });
  } catch (error) {
    sendError(res, error, "Nie udało się anulować rezerwacji.");
  }
});

adminRouter.get("/customers", async (_req, res) => {
  try {
    res.json({ customers: await listCustomers() });
  } catch (error) {
    sendError(res, error, "Nie udało się pobrać klientów.");
  }
});

adminRouter.get("/customers/:uid", async (req, res) => {
  try {
    res.json(await getCustomerWithBookings(String(req.params.uid)));
  } catch (error) {
    sendError(res, error, "Nie udało się pobrać klienta.");
  }
});

adminRouter.get("/blocks", async (_req, res) => {
  try {
    res.json({ blocks: await listBlocks(nowInBusinessZone().date) });
  } catch (error) {
    sendError(res, error, "Nie udało się pobrać blokad.");
  }
});

adminRouter.post("/blocks", async (req, res) => {
  const { date, startHour, endHour } = req.body ?? {};
  const reason =
    typeof req.body?.reason === "string" ? req.body.reason.trim() : "";

  if (!isDateKey(date)) {
    res.status(400).json({ error: "Nieprawidłowa data." });
    return;
  }
  const problem = validateBlock({ date, startHour, endHour });
  if (problem) {
    res.status(400).json({ error: problem });
    return;
  }
  if (reason.length > MAX_REASON_LENGTH) {
    res.status(400).json({ error: "Powód jest zbyt długi." });
    return;
  }

  try {
    const block = await createBlock(getAuthedUser(res).uid, {
      date,
      startHour,
      endHour,
      reason,
    });
    res.status(201).json({ block });
  } catch (error) {
    sendError(res, error, "Nie udało się zablokować terminu.");
  }
});

adminRouter.delete("/blocks/:id", async (req, res) => {
  try {
    await deleteBlock(String(req.params.id));
    res.json({ ok: true });
  } catch (error) {
    sendError(res, error, "Nie udało się odblokować terminu.");
  }
});

// Kalendarium. `?scope=all` includes past events, otherwise upcoming only.
adminRouter.get("/events", async (req, res) => {
  const from = req.query.scope === "all" ? null : nowInBusinessZone().date;
  try {
    res.json({ events: await listEvents(from) });
  } catch (error) {
    sendError(res, error, "Nie udało się pobrać wydarzeń.");
  }
});

adminRouter.post("/events", async (req, res) => {
  const parsed = parseEventInput(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: parsed.error });
    return;
  }
  try {
    const event = await createEvent(getAuthedUser(res).uid, parsed.value);
    res.status(201).json({ event });
  } catch (error) {
    sendError(res, error, "Nie udało się dodać wydarzenia.");
  }
});

adminRouter.put("/events/:id", async (req, res) => {
  const parsed = parseEventInput(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: parsed.error });
    return;
  }
  try {
    res.json({ event: await updateEvent(String(req.params.id), parsed.value) });
  } catch (error) {
    sendError(res, error, "Nie udało się zapisać wydarzenia.");
  }
});

adminRouter.delete("/events/:id", async (req, res) => {
  try {
    await deleteEvent(String(req.params.id));
    res.json({ ok: true });
  } catch (error) {
    sendError(res, error, "Nie udało się usunąć wydarzenia.");
  }
});
