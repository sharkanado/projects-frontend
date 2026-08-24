import { useMemo, useState } from "react";
import { DateCalendar } from "@/domains/booking/components/DateCalendar";
import {
  HourRangePicker,
  type HourRange,
} from "@/domains/booking/components/HourRangePicker";
import {
  addDays,
  getBookableRange,
  getVisibleDayWindow,
  isSameDay,
} from "@/domains/booking/dateUtils";
import { Modal } from "@/shared/ui";

const DAY_LABEL_FORMATTER = new Intl.DateTimeFormat("pl-PL", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

function formatHourRange(range: HourRange): string {
  const start = `${String(range.startHour).padStart(2, "0")}:00`;
  if (range.startHour === range.endHour) {
    return start;
  }
  const end = `${String(range.endHour + 1).padStart(2, "0")}:00`;
  return `${start} – ${end}`;
}

type DaySelection = { date: Date; range: HourRange };

export function BookingPage() {
  const { minDate, maxDate } = useMemo(() => getBookableRange(), []);

  const [anchorDate, setAnchorDate] = useState<Date>(minDate);
  const [selection, setSelection] = useState<DaySelection | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const visibleDays = useMemo(
    () => getVisibleDayWindow(anchorDate, minDate, maxDate),
    [anchorDate, minDate, maxDate],
  );

  function getHoursForDay(day: Date): HourRange | null {
    return selection && isSameDay(selection.date, day) ? selection.range : null;
  }

  function setHoursForDay(day: Date, range: HourRange | null) {
    setSelection(range ? { date: day, range } : null);
  }

  const canGoPrev = anchorDate.getTime() > minDate.getTime();
  const canGoNext = anchorDate.getTime() < maxDate.getTime();

  return (
    <>
      <section className="mt-6">
        <div className="flex flex-col rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => setAnchorDate(addDays(anchorDate, -1))}
              aria-label="Poprzedni dzień"
              className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              ‹
            </button>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
                Godziny
              </h2>
              <button
                type="button"
                onClick={() => setCalendarOpen(true)}
                aria-label="Wybierz datę z kalendarza"
                className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3.75 8.25h16.5M4.5 6h15a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75V6.75A.75.75 0 0 1 4.5 6Z"
                  />
                </svg>
              </button>
            </div>
            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => setAnchorDate(addDays(anchorDate, 1))}
              aria-label="Następny dzień"
              className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              ›
            </button>
          </div>
          <p className="mt-1 text-sm text-stone-500">
            Kliknij i przeciągnij, aby zaznaczyć kilka godzin pod rząd.
          </p>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {visibleDays.map((day) => {
              const today = isSameDay(day, minDate);

              return (
                <div key={day.toISOString()} className="flex flex-col">
                  <p className="text-center text-xs font-semibold tracking-wide text-stone-500 uppercase">
                    {DAY_LABEL_FORMATTER.format(day)}
                    {today && " (dziś)"}
                  </p>
                  <div className="mt-1.5">
                    <HourRangePicker
                      value={getHoursForDay(day)}
                      onChange={(range) => setHoursForDay(day, range)}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {selection && (
            <p className="mt-3 text-stone-700">
              Wybrano: {DAY_LABEL_FORMATTER.format(selection.date)},{" "}
              {formatHourRange(selection.range)}
            </p>
          )}
        </div>
      </section>

      <Modal
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        title="Wybierz termin"
      >
        <DateCalendar
          value={anchorDate}
          onChange={(date) => {
            setAnchorDate(date);
            setCalendarOpen(false);
          }}
          minDate={minDate}
          maxDate={maxDate}
        />
      </Modal>
    </>
  );
}
