import { useState } from "react";
import { BookingCard } from "@/domains/bookings/components/BookingCard";
import { isUpcoming } from "@/domains/bookings/format";
import { useMyBookings } from "@/domains/bookings/hooks/useMyBookings";
import { Container, CtaLink, PageHeader } from "@/domains/site/components/ui";
import { ROUTES } from "@/domains/site/config";
import { Eyebrow, Panel, Tag } from "@/shared/ui";

type TabKey = "upcoming" | "history";

export function BookingsPage() {
  const { bookings, loading, error, reload, cancel } = useMyBookings();
  const [tab, setTab] = useState<TabKey>("upcoming");

  const upcoming = bookings.filter((booking) => isUpcoming(booking));
  const history = bookings
    .filter((booking) => !isUpcoming(booking))
    .sort((a, b) =>
      a.date === b.date ? b.startHour - a.startHour : a.date < b.date ? 1 : -1,
    );

  const shown = tab === "upcoming" ? upcoming : history;

  return (
    <>
      <PageHeader
        eyebrow="Twoje treningi"
        title="Moje rezerwacje"
        intro="Wszystkie zaplanowane wizyty i historia Waszych treningów."
        action={<CtaLink to={ROUTES.book}>Zarezerwuj termin</CtaLink>}
      />

      <Container className="pt-6 pb-20">
        <div
          role="tablist"
          aria-label="Rezerwacje"
          className="flex gap-6 border-b border-line"
        >
          {(
            [
              ["upcoming", "Nadchodzące", upcoming.length],
              ["history", "Historia", history.length],
            ] as const
          ).map(([key, label, count]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`-mb-px flex items-center gap-2 border-b-2 pb-3 text-sm font-semibold transition-colors ${
                tab === key
                  ? "border-cta text-cta"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {label}
              {count > 0 && (
                <Tag tone={key === "upcoming" ? "green" : "gray"}>{count}</Tag>
              )}
            </button>
          ))}
        </div>

        <div className="mt-6" role="tabpanel">
          <Eyebrow>
            {tab === "upcoming" ? "Już w kalendarzu" : "Minione wizyty"}
          </Eyebrow>

          {loading && (
            <p className="mt-4 text-muted">Wczytywanie rezerwacji...</p>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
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

          {!loading && !error && shown.length === 0 && (
            <Panel className="mt-3 text-sm text-muted">
              {bookings.length === 0
                ? "Nie masz jeszcze rezerwacji. Zarezerwuj pierwszy termin."
                : tab === "upcoming"
                  ? "Nie masz zaplanowanych rezerwacji."
                  : "Historia jest jeszcze pusta."}
            </Panel>
          )}

          {shown.length > 0 && (
            <Panel className="mt-3">
              <ul className="divide-y divide-[#f1e9e8]">
                {shown.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onCancel={tab === "upcoming" ? cancel : undefined}
                  />
                ))}
              </ul>
            </Panel>
          )}
        </div>
      </Container>
    </>
  );
}
