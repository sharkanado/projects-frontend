import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DateCalendar } from "@/domains/booking/components/DateCalendar";
import {
  HourRangePicker,
  type HourRange,
} from "@/domains/booking/components/HourRangePicker";
import {
  addDays,
  getBookableRange,
  getStripStart,
  isSameDay,
  toDateKey,
} from "@/domains/booking/dateUtils";
import {
  createBooking,
  formatBookingDate,
  formatHoursCount,
  formatPrice,
  formatTimeRange,
  useAvailability,
  type Booking,
} from "@/domains/bookings";
import { Container, PageHeader } from "@/domains/site/components/ui";
import { BUSINESS, PRICE_PER_HOUR, ROUTES } from "@/domains/site/config";
import { IMAGES } from "@/domains/site/images";
import { Arrow, Label, Modal, Panel, Tag, buttonClass } from "@/shared/ui";

const STRIP_DAYS = 7;

const WEEKDAY = new Intl.DateTimeFormat("pl-PL", { weekday: "short" });
const MONTH_SHORT = new Intl.DateTimeFormat("pl-PL", { month: "short" });
const FULL_DAY = new Intl.DateTimeFormat("pl-PL", {
  weekday: "short",
  day: "numeric",
  month: "long",
});

function weekdayLabel(date: Date): string {
  const text = WEEKDAY.format(date).replace(".", "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function BookingPage() {
  const { minDate, maxDate } = useMemo(() => getBookableRange(), []);
  const lastStripStart = addDays(maxDate, -(STRIP_DAYS - 1));

  const [selectedDate, setSelectedDate] = useState<Date>(minDate);
  const [stripStart, setStripStart] = useState<Date>(minDate);
  const [range, setRange] = useState<HourRange | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev">("next");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const availability = useAvailability();

  const stripDays = useMemo(
    () => Array.from({ length: STRIP_DAYS }, (_, i) => addDays(stripStart, i)),
    [stripStart],
  );

  const canGoPrev = stripStart.getTime() > minDate.getTime();
  const canGoNext = stripStart.getTime() < lastStripStart.getTime();

  function pageStrip(direction: "next" | "prev") {
    const target = addDays(stripStart, direction === "next" ? 7 : -7);
    const clamped =
      target.getTime() < minDate.getTime()
        ? minDate
        : target.getTime() > lastStripStart.getTime()
          ? lastStripStart
          : target;
    setSlideDirection(direction);
    setStripStart(clamped);
  }

  function selectDay(date: Date) {
    setSelectedDate(date);
    setRange(null);
    setSubmitError(null);
    setConfirmed(null);
  }

  function pickFromCalendar(date: Date) {
    const nextStart = getStripStart(date, minDate, maxDate, STRIP_DAYS);
    setSlideDirection(
      nextStart.getTime() >= stripStart.getTime() ? "next" : "prev",
    );
    setStripStart(nextStart);
    selectDay(date);
    setCalendarOpen(false);
  }

  function getDisabledHours(day: Date): ReadonlySet<number> {
    const disabled = new Set(availability.taken[toDateKey(day)] ?? []);
    const now = new Date();
    if (isSameDay(day, now)) {
      // the current hour has already started
      for (let hour = 0; hour <= now.getHours(); hour++) {
        disabled.add(hour);
      }
    }
    return disabled;
  }

  function handleRangeChange(next: HourRange | null) {
    setRange(next);
    setSubmitError(null);
    setConfirmed(null);
  }

  async function handleConfirm() {
    if (!range || submitting) {
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const booking = await createBooking({
        date: toDateKey(selectedDate),
        startHour: range.startHour,
        endHour: range.endHour,
      });
      setConfirmed(booking);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Nie udało się zarezerwować terminu. Spróbuj ponownie.",
      );
    } finally {
      setRange(null);
      setSubmitting(false);
      void availability.reload();
    }
  }

  const hours = range ? range.endHour - range.startHour + 1 : 0;
  const dayTitle = FULL_DAY.format(selectedDate).toUpperCase();

  return (
    <>
      <PageHeader
        eyebrow="Wybierzcie swoją godzinę"
        title="Zarezerwuj termin"
        intro="Zaznacz jedną godzinę lub kilka godzin pod rząd. Salka będzie tylko dla Was."
      />

      <Container className="pt-8 pb-20">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(270px,0.75fr)]">
          <Panel className="sm:!p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Label>Dostępność</Label>
                <h2 className="mt-1 font-display text-lg font-bold text-ink">
                  Wybierz dzień
                </h2>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={!canGoPrev}
                  onClick={() => pageStrip("prev")}
                  aria-label="Poprzednie dni"
                  className={buttonClass("outline", "sm", "!px-3.5")}
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarOpen(true)}
                  aria-label="Wybierz datę z kalendarza"
                  className={buttonClass("outline", "sm", "!px-3.5")}
                >
                  ▦
                </button>
                <button
                  type="button"
                  disabled={!canGoNext}
                  onClick={() => pageStrip("next")}
                  aria-label="Następne dni"
                  className={buttonClass("outline", "sm", "!px-3.5")}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-x-clip">
              <div
                key={stripStart.getTime()}
                data-direction={slideDirection}
                className="day-slide grid grid-cols-7 gap-1.5 sm:gap-2"
              >
                {stripDays.map((day) => {
                  const active = isSameDay(day, selectedDate);
                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      aria-pressed={active}
                      aria-label={formatBookingDate(toDateKey(day))}
                      onClick={() => selectDay(day)}
                      className={`flex min-h-[72px] flex-col items-center justify-center rounded-xl border text-[11px] font-semibold transition-colors sm:min-h-[78px] ${
                        active
                          ? "border-cta bg-cta-soft text-cta"
                          : "border-line bg-white text-ink hover:border-cta"
                      }`}
                    >
                      <span>{weekdayLabel(day)}</span>
                      <b className="font-display text-lg leading-tight font-bold">
                        {day.getDate()}
                      </b>
                      <span className="text-[10px] font-medium opacity-70">
                        {MONTH_SHORT.format(day).replace(".", "")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-2">
              <div>
                <Label>{dayTitle}</Label>
                <h2
                  className="mt-1 font-display text-lg font-bold text-ink"
                  aria-live="polite"
                >
                  Dostępne godziny
                </h2>
              </div>
              <span className="text-xs text-muted">06:00 — 24:00</span>
            </div>

            <div className="mt-3">
              <HourRangePicker
                value={range}
                onChange={handleRangeChange}
                disabledHours={getDisabledHours(selectedDate)}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-[3px] bg-cta" /> Wybrana
              </span>
              <span className="flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-[3px] border border-[#ddd] bg-white" />{" "}
                Dostępna
              </span>
              <span className="flex items-center gap-1.5">
                <i className="h-2.5 w-2.5 rounded-[3px] bg-[#e8e3e1]" />{" "}
                Niedostępna
              </span>
              <span className="w-full sm:ml-auto sm:w-auto">
                Przeciągnij, aby zaznaczyć kilka godzin.
              </span>
            </div>

            {availability.error && (
              <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">
                {availability.error}{" "}
                <button
                  type="button"
                  onClick={() => void availability.reload()}
                  className="font-semibold underline underline-offset-4"
                >
                  Spróbuj ponownie
                </button>
              </p>
            )}
          </Panel>

          <aside className="lg:sticky lg:top-28">
            <Panel>
              {IMAGES.hero.src && (
                <img
                  src={IMAGES.hero.src}
                  alt=""
                  className="h-32 w-full rounded-xl object-cover"
                />
              )}
              <div className="mt-5">
                <Label>Podsumowanie</Label>
                <h2 className="mt-1 font-display text-lg font-bold text-ink">
                  Wasz trening
                </h2>

                {confirmed ? (
                  <div role="status" className="mt-3">
                    <Tag tone="green">Rezerwacja potwierdzona</Tag>
                    <p className="mt-3 text-sm font-semibold text-ink first-letter:uppercase">
                      {formatBookingDate(confirmed.date)}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">
                      {formatTimeRange(confirmed.startHour, confirmed.endHour)}{" "}
                      · {formatPrice(confirmed.priceTotal)}
                    </p>
                    <p className="mt-3 text-sm text-muted">
                      Do zobaczenia w salce!
                    </p>
                    <Link
                      to={ROUTES.bookings}
                      className={buttonClass("primary", "md", "mt-4 w-full")}
                    >
                      Zobacz moje rezerwacje <Arrow />
                    </Link>
                  </div>
                ) : (
                  <>
                    <p className="mt-2 text-[13px] text-muted first-letter:uppercase">
                      {range
                        ? `${formatBookingDate(toDateKey(selectedDate))}, ${formatTimeRange(range.startHour, range.endHour)}`
                        : "Wybierz dzień i godziny"}
                    </p>
                    <div className="mt-4 flex justify-between text-[13px] text-muted">
                      <span>Czas wynajmu</span>
                      <b className="text-ink">
                        {hours ? formatHoursCount(hours) : "—"}
                      </b>
                    </div>
                    <div className="mt-3.5 flex justify-between border-t border-line pt-3.5 text-sm">
                      <b className="text-ink">Razem</b>
                      <b className="text-ink">
                        {hours ? formatPrice(hours * PRICE_PER_HOUR) : "— zł"}
                      </b>
                    </div>

                    {submitError && (
                      <p
                        role="alert"
                        className="mt-3 rounded-xl bg-red-50 p-3 text-[13px] text-red-800"
                      >
                        {submitError}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => void handleConfirm()}
                      disabled={!range || submitting}
                      className={buttonClass("primary", "md", "mt-4 w-full")}
                    >
                      {submitting ? "Rezerwowanie..." : "Potwierdź rezerwację"}
                      {!submitting && <Arrow />}
                    </button>
                    <p className="mt-3 text-xs leading-5 text-muted">
                      Rezerwujesz pełne godziny. {BUSINESS.pricePerHour} zł za
                      godzinę.
                    </p>
                  </>
                )}
              </div>
            </Panel>
          </aside>
        </div>
      </Container>

      <Modal
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        title="Wybierz termin"
      >
        <DateCalendar
          value={selectedDate}
          onChange={pickFromCalendar}
          minDate={minDate}
          maxDate={maxDate}
        />
      </Modal>
    </>
  );
}
