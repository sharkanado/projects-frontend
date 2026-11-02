import { useEffect, useState } from "react";
import {
  addMonths,
  isSameDay,
  startOfMonth,
} from "@/domains/booking/dateUtils";

const WEEKDAY_LABELS = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Nd"];
const MONTH_LABELS = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

type DateCalendarProps = {
  value: Date | null;
  onChange: (date: Date) => void;
  minDate: Date;
  maxDate: Date;
};

export function DateCalendar({
  value,
  onChange,
  minDate,
  maxDate,
}: DateCalendarProps) {
  const [viewMonth, setViewMonth] = useState(() =>
    startOfMonth(value ?? minDate),
  );

  useEffect(() => {
    if (!value) {
      return;
    }
    const valueMonth = startOfMonth(value);
    setViewMonth((current) =>
      current.getTime() === valueMonth.getTime() ? current : valueMonth,
    );
  }, [value]);

  const minMonth = startOfMonth(minDate);
  const maxMonth = startOfMonth(maxDate);
  const canGoPrev = viewMonth.getTime() > minMonth.getTime();
  const canGoNext = viewMonth.getTime() < maxMonth.getTime();

  const firstWeekday = (viewMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(
    viewMonth.getFullYear(),
    viewMonth.getMonth() + 1,
    0,
  ).getDate();

  const cells: (Date | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(viewMonth.getFullYear(), viewMonth.getMonth(), i + 1),
    ),
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={() => setViewMonth((current) => addMonths(current, -1))}
          className="rounded-lg p-2 text-stone-600 hover:bg-cta-soft disabled:opacity-30 disabled:hover:bg-transparent"
          aria-label="Poprzedni miesiąc"
        >
          ‹
        </button>
        <span className="font-display text-sm font-bold text-ink">
          {MONTH_LABELS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
        </span>
        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => setViewMonth((current) => addMonths(current, 1))}
          className="rounded-lg p-2 text-stone-600 hover:bg-cta-soft disabled:opacity-30 disabled:hover:bg-transparent"
          aria-label="Następny miesiąc"
        >
          ›
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs font-medium text-stone-500">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((date, index) => {
          if (!date) {
            return <span key={`blank-${index}`} />;
          }

          const disabled =
            date.getTime() < minDate.getTime() ||
            date.getTime() > maxDate.getTime();
          const selected = value ? isSameDay(date, value) : false;

          return (
            <button
              key={date.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => onChange(date)}
              className={`aspect-square rounded-lg text-sm ${
                selected
                  ? "bg-cta text-white"
                  : disabled
                    ? "text-stone-300"
                    : "text-stone-700 hover:bg-cta-soft"
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
