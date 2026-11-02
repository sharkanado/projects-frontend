export const BOOKABLE_DAYS = 30;

export function startOfDay(date: Date): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

/** Local calendar date as YYYY-MM-DD (the format the API uses). */
export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromDateKey(key: string): Date {
  const [year = 0, month = 1, day = 1] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function getBookableRange(today: Date = new Date()): {
  minDate: Date;
  maxDate: Date;
} {
  const minDate = startOfDay(today);
  const maxDate = addDays(minDate, BOOKABLE_DAYS - 1);
  return { minDate, maxDate };
}

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Returns `windowSize` consecutive dates within [minDate, maxDate] that include
 * `selectedDate`, keeping it centered except when clamped against either edge
 * of the range (e.g. selecting the first bookable day shows it plus the two
 * days after; selecting the last shows it plus the two days before).
 */
export function getVisibleDayWindow(
  selectedDate: Date,
  minDate: Date,
  maxDate: Date,
  windowSize = 3,
): Date[] {
  const totalDays =
    Math.round((maxDate.getTime() - minDate.getTime()) / MS_PER_DAY) + 1;
  const size = Math.min(windowSize, totalDays);
  const selectedIndex = Math.round(
    (selectedDate.getTime() - minDate.getTime()) / MS_PER_DAY,
  );
  const startIndex = Math.min(Math.max(selectedIndex - 1, 0), totalDays - size);

  return Array.from({ length: size }, (_, i) =>
    addDays(minDate, startIndex + i),
  );
}

/**
 * First day of a `windowSize`-day strip that contains `selectedDate`, with the
 * selection roughly centered and the strip kept inside [minDate, maxDate].
 */
export function getStripStart(
  selectedDate: Date,
  minDate: Date,
  maxDate: Date,
  windowSize = 7,
): Date {
  const totalDays =
    Math.round((maxDate.getTime() - minDate.getTime()) / MS_PER_DAY) + 1;
  const size = Math.min(windowSize, totalDays);
  const selectedIndex = Math.round(
    (selectedDate.getTime() - minDate.getTime()) / MS_PER_DAY,
  );
  const startIndex = Math.min(
    Math.max(selectedIndex - Math.floor(size / 2), 0),
    totalDays - size,
  );
  return addDays(minDate, startIndex);
}
