import { isDateKey } from "./bookingRules.js";

export const MAX_TITLE = 120;
export const MAX_LOCATION = 120;
export const MAX_DESCRIPTION = 1000;
export const MAX_URL = 500;

/** What the admin may set on an event. Optional text fields are null when empty. */
export type EventInput = {
  title: string;
  date: string; // YYYY-MM-DD
  time: string | null; // HH:MM
  location: string | null;
  description: string | null;
  url: string | null; // https link, usually a Facebook event
};

export type ParsedEvent =
  | { ok: true; value: EventInput }
  | { ok: false; error: string };

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function optionalText(
  value: unknown,
  max: number,
  label: string,
): { value: string | null } | { error: string } {
  if (value === undefined || value === null) {
    return { value: null };
  }
  if (typeof value !== "string") {
    return { error: `Nieprawidłowe pole: ${label}.` };
  }
  const trimmed = value.trim();
  if (trimmed.length > max) {
    return { error: `${label} jest zbyt długie (najwyżej ${max} znaków).` };
  }
  return { value: trimmed || null };
}

/** Only absolute https links: nothing like javascript: or data: can be stored. */
export function normalizeUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    return url.protocol === "https:" && url.hostname.includes(".")
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/** Validates and cleans an event coming from the admin form. */
export function parseEventInput(body: unknown): ParsedEvent {
  const data = (body ?? {}) as Record<string, unknown>;

  const title = typeof data.title === "string" ? data.title.trim() : "";
  if (!title) {
    return { ok: false, error: "Podaj nazwę wydarzenia." };
  }
  if (title.length > MAX_TITLE) {
    return {
      ok: false,
      error: `Nazwa jest zbyt długa (najwyżej ${MAX_TITLE} znaków).`,
    };
  }

  if (!isDateKey(data.date)) {
    return { ok: false, error: "Podaj poprawną datę wydarzenia." };
  }

  let time: string | null = null;
  if (data.time !== undefined && data.time !== null && data.time !== "") {
    if (typeof data.time !== "string" || !TIME_RE.test(data.time)) {
      return { ok: false, error: "Godzina musi mieć format GG:MM." };
    }
    time = data.time;
  }

  const location = optionalText(data.location, MAX_LOCATION, "Miejsce");
  if ("error" in location) {
    return { ok: false, error: location.error };
  }
  const description = optionalText(data.description, MAX_DESCRIPTION, "Opis");
  if ("error" in description) {
    return { ok: false, error: description.error };
  }

  let url: string | null = null;
  const rawUrl = optionalText(data.url, MAX_URL, "Link");
  if ("error" in rawUrl) {
    return { ok: false, error: rawUrl.error };
  }
  if (rawUrl.value) {
    url = normalizeUrl(rawUrl.value);
    if (!url) {
      return {
        ok: false,
        error:
          "Link musi zaczynać się od https:// (np. adres wydarzenia na Facebooku).",
      };
    }
  }

  return {
    ok: true,
    value: {
      title,
      date: data.date,
      time,
      location: location.value,
      description: description.value,
      url,
    },
  };
}
