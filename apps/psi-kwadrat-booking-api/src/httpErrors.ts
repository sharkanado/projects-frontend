import type { Response } from "express";
import {
  BlockConflictError,
  BlockNotFoundError,
  BlockOverlapError,
} from "./blocks.js";
import { CustomerNotFoundError } from "./customers.js";
import { EventNotFoundError } from "./events.js";
import {
  BookingNotFoundError,
  CannotCancelError,
  SlotTakenError,
} from "./bookings.js";

/** Maps domain errors to HTTP responses; anything else is a logged 500. */
export function sendError(
  res: Response,
  error: unknown,
  fallback: string,
): void {
  if (error instanceof BlockConflictError) {
    res.status(409).json({ error: error.message, conflicts: error.conflicts });
  } else if (
    error instanceof SlotTakenError ||
    error instanceof CannotCancelError ||
    error instanceof BlockOverlapError
  ) {
    res.status(409).json({ error: error.message });
  } else if (
    error instanceof BookingNotFoundError ||
    error instanceof BlockNotFoundError ||
    error instanceof CustomerNotFoundError ||
    error instanceof EventNotFoundError
  ) {
    res.status(404).json({ error: error.message });
  } else {
    console.error(error);
    res.status(500).json({ error: fallback });
  }
}
