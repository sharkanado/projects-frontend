import { useMemo, useState } from "react";
import { addDays, toDateKey } from "@/domains/booking/dateUtils";
import { AdminBookingRow } from "@/domains/admin/components/AdminBookingRow";
import { useAdminBookings } from "@/domains/admin/hooks/useAdminBookings";
import type { AdminBooking } from "@/domains/admin/types";
import { formatBookingDate } from "@/domains/bookings";
import { FIELD_CLASS, Label, Panel } from "@/shared/ui";

type Range = "upcoming" | "past";

const RANGES: Record<Range, { label: string; from: number; to: number }> = {
  upcoming: { label: "Nadchodzące (60 dni)", from: 0, to: 60 },
  past: { label: "Ostatnie 30 dni", from: -30, to: -1 },
};

function matches(booking: AdminBooking, query: string): boolean {
  if (!query) {
    return true;
  }
  const haystack =
    `${booking.customer.name} ${booking.customer.phone ?? ""} ${booking.customer.email ?? ""}`.toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export function AdminBookingsTab() {
  const [range, setRange] = useState<Range>("upcoming");
  const [showCancelled, setShowCancelled] = useState(false);
  const [query, setQuery] = useState("");

  const { from, to } = useMemo(() => {
    const today = new Date();
    const config = RANGES[range];
    return {
      from: toDateKey(addDays(today, config.from)),
      to: toDateKey(addDays(today, config.to)),
    };
  }, [range]);

  const { bookings, loading, error, reload, cancel } = useAdminBookings(
    from,
    to,
  );

  const visible = bookings
    .filter((booking) => showCancelled || booking.status === "confirmed")
    .filter((booking) => matches(booking, query.trim()));

  const days = useMemo(() => {
    const grouped = new Map<string, AdminBooking[]>();
    for (const booking of visible) {
      grouped.set(booking.date, [
        ...(grouped.get(booking.date) ?? []),
        booking,
      ]);
    }
    const entries = [...grouped.entries()];
    return range === "past" ? entries.reverse() : entries;
  }, [visible, range]);

  const confirmedCount = bookings.filter(
    (b) => b.status === "confirmed",
  ).length;

  return (
    <div className="space-y-6">
      <Panel className="!p-4 sm:!p-5">
        <div className="grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-end">
          <div>
            <Label className="mb-2">Okres</Label>
            <div className="flex gap-2">
              {(Object.keys(RANGES) as Range[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setRange(key)}
                  aria-pressed={range === key}
                  className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                    range === key
                      ? "border-cta bg-cta-soft text-cta"
                      : "border-line bg-white text-ink hover:border-cta"
                  }`}
                >
                  {RANGES[key].label}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <Label className="mb-2">Szukaj klienta</Label>
            <input
              type="search"
              className={FIELD_CLASS}
              placeholder="Imię, nazwisko, telefon lub e-mail"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label className="flex items-center gap-2 pb-3 text-[13px] text-ink">
            <input
              type="checkbox"
              checked={showCancelled}
              onChange={(event) => setShowCancelled(event.target.checked)}
              className="h-4 w-4 accent-[#c94139]"
            />
            Pokaż anulowane
          </label>
        </div>
      </Panel>

      {loading && <p className="text-muted">Wczytywanie rezerwacji...</p>}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => void reload()}
            className="mt-2 font-semibold underline underline-offset-4"
          >
            Spróbuj ponownie
          </button>
        </div>
      )}

      {!loading && !error && (
        <p className="text-sm text-muted">
          {confirmedCount === 0
            ? "Brak potwierdzonych rezerwacji w tym okresie."
            : `Potwierdzone rezerwacje w tym okresie: ${confirmedCount}.`}
        </p>
      )}

      {!loading && !error && visible.length === 0 && confirmedCount > 0 && (
        <Panel className="text-sm text-muted">
          Żadna rezerwacja nie pasuje do wyszukiwania.
        </Panel>
      )}

      {days.map(([date, items]) => (
        <section key={date}>
          <h2 className="mb-2 font-display text-base font-bold text-ink first-letter:uppercase">
            {formatBookingDate(date)}
          </h2>
          <Panel>
            <ul className="divide-y divide-[#f1e9e8]">
              {items.map((booking) => (
                <AdminBookingRow
                  key={booking.id}
                  booking={booking}
                  onCancel={cancel}
                />
              ))}
            </ul>
          </Panel>
        </section>
      ))}
    </div>
  );
}
