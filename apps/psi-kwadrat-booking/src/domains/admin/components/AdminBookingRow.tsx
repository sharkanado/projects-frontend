import { ConfirmAction } from "@/domains/admin/components/ConfirmAction";
import type { AdminBooking } from "@/domains/admin/types";
import {
  formatBookingDate,
  formatHoursCount,
  formatPrice,
  formatTimeRange,
} from "@/domains/bookings";
import { hasEnded } from "@/domains/bookings/format";
import { Tag } from "@/shared/ui";

type AdminBookingRowProps = {
  booking: AdminBooking;
  /** Resolves to an error message, or null on success. */
  onCancel: (id: string) => Promise<string | null>;
  /**
   * "agenda": grouped under a day heading, shows who booked.
   * "customer": on a customer's page, shows the date instead of the customer.
   */
  mode?: "agenda" | "customer";
};

/** One reservation row for the admin lists. Render inside a <ul>. */
export function AdminBookingRow({
  booking,
  onCancel,
  mode = "agenda",
}: AdminBookingRowProps) {
  const cancelled = booking.status === "cancelled";
  const finished = !cancelled && hasEnded(booking);
  const { customer } = booking;

  return (
    <li
      className={`grid gap-3 py-4 first:pt-0 last:pb-0 sm:items-center ${
        mode === "agenda"
          ? "sm:grid-cols-[170px_1fr_auto]"
          : "sm:grid-cols-[1fr_auto]"
      }`}
    >
      <div>
        {mode === "customer" && (
          <p className="text-sm font-bold text-ink first-letter:uppercase">
            {formatBookingDate(booking.date)}
          </p>
        )}
        <p
          className={`font-display font-bold ${
            mode === "customer" ? "text-[15px]" : "text-base"
          } ${cancelled ? "text-muted line-through" : "text-ink"}`}
        >
          {formatTimeRange(booking.startHour, booking.endHour)}
        </p>
        <p className="text-[13px] text-muted">
          {formatHoursCount(booking.hours)} · {formatPrice(booking.priceTotal)}
        </p>
      </div>

      {mode === "agenda" && (
        <div className="min-w-0 text-sm">
          <p className="font-bold text-ink">{customer.name}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[13px] text-muted">
            {customer.phone && (
              <a
                href={`tel:${customer.phone.replace(/\s+/g, "")}`}
                className="font-semibold text-cta hover:text-cta-hover"
              >
                {customer.phone}
              </a>
            )}
            {customer.email && (
              <a
                href={`mailto:${customer.email}`}
                className="break-all hover:text-cta"
              >
                {customer.email}
              </a>
            )}
          </p>
        </div>
      )}

      <div className="flex flex-col items-start gap-2 sm:items-end">
        {cancelled ? (
          <Tag tone="red">
            {booking.cancelledBy === "admin"
              ? "Anulowana przez salon"
              : "Anulowana przez klienta"}
          </Tag>
        ) : finished ? (
          <Tag tone="gray">Zakończona</Tag>
        ) : (
          <Tag tone="green">Potwierdzona</Tag>
        )}
        {!cancelled && !finished && (
          <ConfirmAction
            label="Anuluj rezerwację"
            question="Anulować? Klient nie dostanie powiadomienia."
            confirmLabel="Tak, anuluj"
            onConfirm={() => onCancel(booking.id)}
          />
        )}
      </div>
    </li>
  );
}
