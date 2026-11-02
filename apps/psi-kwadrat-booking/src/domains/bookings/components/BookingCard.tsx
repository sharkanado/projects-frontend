import { useState } from "react";
import {
  canCancel,
  formatBookingDate,
  formatHoursCount,
  formatPrice,
  formatTimeRange,
  isUpcoming,
} from "@/domains/bookings/format";
import { fromDateKey } from "@/domains/booking/dateUtils";
import type { Booking } from "@/domains/bookings/types";
import { Tag } from "@/shared/ui";

const MONTH = new Intl.DateTimeFormat("pl-PL", { month: "short" });

type BookingCardProps = {
  booking: Booking;
  /** Resolves to an error message, or null on success. */
  onCancel?: (id: string) => Promise<string | null>;
};

/** One reservation row. Render inside a <ul> in a Panel. */
export function BookingCard({ booking, onCancel }: BookingCardProps) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cancelled = booking.status === "cancelled";
  const upcoming = isUpcoming(booking);
  const cancellable = Boolean(onCancel) && canCancel(booking);
  const date = fromDateKey(booking.date);

  async function handleCancel() {
    if (!onCancel) {
      return;
    }
    setBusy(true);
    setError(null);
    const message = await onCancel(booking.id);
    setBusy(false);
    if (message) {
      setError(message);
    }
    setConfirming(false);
  }

  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            aria-hidden="true"
            className={`grid h-14 w-[52px] shrink-0 place-content-center rounded-xl text-center ${
              upcoming ? "bg-cta-soft text-cta" : "bg-[#f3efee] text-[#7d7681]"
            }`}
          >
            <span className="text-[10px] font-bold uppercase">
              {MONTH.format(date).replace(".", "")}
            </span>
            <b className="font-display text-xl leading-none font-extrabold">
              {String(date.getDate()).padStart(2, "0")}
            </b>
          </div>
          <div className="min-w-0">
            <p
              className={`text-sm font-bold first-letter:uppercase ${
                cancelled ? "text-muted line-through" : "text-ink"
              }`}
            >
              {formatBookingDate(booking.date)}
            </p>
            <p className="mt-0.5 text-[13px] text-muted">
              {formatTimeRange(booking.startHour, booking.endHour)} ·{" "}
              {formatHoursCount(booking.hours)}
              {upcoming && " · salka na wyłączność"}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          {cancelled ? (
            <Tag tone="red">
              {booking.cancelledBy === "admin"
                ? "Anulowana przez salon"
                : "Anulowana"}
            </Tag>
          ) : upcoming ? (
            <Tag tone="green">Potwierdzona</Tag>
          ) : null}
          <p
            className={`font-display text-sm font-bold ${
              cancelled || !upcoming ? "text-[#7d7681]" : "text-ink"
            } ${upcoming ? "mt-2" : ""}`}
          >
            {formatPrice(booking.priceTotal)}
          </p>
        </div>
      </div>

      {cancellable && !confirming && (
        <div className="mt-2 text-right">
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="text-xs font-bold text-cta hover:text-cta-hover"
          >
            Anuluj rezerwację
          </button>
        </div>
      )}

      {cancellable && confirming && (
        <div className="mt-3 flex flex-wrap items-center justify-end gap-3 rounded-xl bg-cta-soft p-3 text-[13px]">
          <span className="text-ink">Na pewno anulować ten termin?</span>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleCancel()}
            className="rounded-full bg-cta px-4 py-1.5 font-bold text-white hover:bg-cta-hover disabled:opacity-60"
          >
            {busy ? "Anulowanie..." : "Tak, anuluj"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => setConfirming(false)}
            className="rounded-full border border-[#e5d8d5] bg-white px-4 py-1.5 font-semibold text-ink hover:border-cta"
          >
            Nie
          </button>
        </div>
      )}

      {error && <p className="mt-2 text-right text-xs text-red-700">{error}</p>}
    </li>
  );
}
