import { Link } from "react-router-dom";
import { AccountSummary } from "@/domains/account/components/AccountSummary";
import { useProfile } from "@/domains/account/hooks/useProfile";
import { useAuth } from "@/domains/auth";
import { BookingCard, isUpcoming, useMyBookings } from "@/domains/bookings";
import { Container, CtaLink, PageHeader } from "@/domains/site/components/ui";
import { ROUTES } from "@/domains/site/config";
import { Label, Panel } from "@/shared/ui";

const SHOWN_BOOKINGS = 3;

export function AccountPage() {
  const { user, logOut } = useAuth();
  const { profile, loading, error } = useProfile();
  const bookings = useMyBookings();

  const upcoming = bookings.bookings.filter((booking) => isUpcoming(booking));

  return (
    <>
      <PageHeader
        eyebrow="Strefa dla Was"
        title="Moje konto"
        intro="Tu znajdziesz swoje dane i najbliższe treningi."
      />

      <Container className="pt-8 pb-20">
        <div className="grid items-start gap-5 md:grid-cols-[330px_1fr]">
          <AccountSummary
            email={user?.email ?? null}
            profile={profile}
            loading={loading}
            error={error}
            onSignOut={() => void logOut()}
          />

          <Panel>
            <div className="flex items-start justify-between gap-4">
              <div>
                <Label>Twoje plany</Label>
                <h2 className="mt-1 font-display text-lg font-bold text-ink">
                  Nadchodzące rezerwacje
                </h2>
              </div>
              <Link
                to={ROUTES.bookings}
                className="shrink-0 text-xs font-bold text-cta hover:text-cta-hover"
              >
                Wszystkie rezerwacje →
              </Link>
            </div>

            {bookings.loading && (
              <p className="mt-4 text-muted">Wczytywanie...</p>
            )}
            {bookings.error && (
              <p className="mt-4 text-sm text-red-700">{bookings.error}</p>
            )}
            {!bookings.loading && !bookings.error && upcoming.length === 0 && (
              <p className="mt-4 text-sm text-muted">
                Nie masz zaplanowanych rezerwacji.
              </p>
            )}
            {upcoming.length > 0 && (
              <ul className="mt-4 divide-y divide-[#f1e9e8]">
                {upcoming.slice(0, SHOWN_BOOKINGS).map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </ul>
            )}

            <CtaLink to={ROUTES.book} className="mt-5">
              {upcoming.length > 0
                ? "Zarezerwuj kolejny trening"
                : "Zarezerwuj termin"}
            </CtaLink>
          </Panel>
        </div>
      </Container>
    </>
  );
}
