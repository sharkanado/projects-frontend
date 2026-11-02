import { Link, useParams } from "react-router-dom";
import { AdminBookingRow } from "@/domains/admin/components/AdminBookingRow";
import { useCustomer } from "@/domains/admin/hooks/useCustomers";
import { formatBookingDate } from "@/domains/bookings";
import { hasEnded } from "@/domains/bookings/format";
import { ROUTES } from "@/domains/site/config";
import { DataRow, Label, Panel } from "@/shared/ui";

const BACK_PATH = `${ROUTES.admin}/klienci`;

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl bg-cta-soft px-4 py-3">
      <p className="font-display text-2xl leading-none font-extrabold text-ink">
        {value}
      </p>
      <p className="mt-1.5 text-xs text-muted">{label}</p>
    </div>
  );
}

/** One customer: contact details, counters and all their reservations. */
export function CustomerPage() {
  const { uid = "" } = useParams();
  const { customer, bookings, loading, error, reload, cancel } =
    useCustomer(uid);

  const upcoming = bookings.filter(
    (b) => b.status === "confirmed" && !hasEnded(b),
  );
  const history = bookings
    .filter((b) => !upcoming.includes(b))
    .sort((a, b) =>
      a.date === b.date ? b.startHour - a.startHour : a.date < b.date ? 1 : -1,
    );

  return (
    <div className="space-y-6">
      <Link
        to={BACK_PATH}
        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-cta hover:text-cta-hover"
      >
        <span aria-hidden="true">←</span> Wszyscy klienci
      </Link>

      {loading && <p className="text-muted">Wczytywanie klienta...</p>}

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

      {customer && (
        <>
          <div className="grid items-start gap-5 md:grid-cols-[300px_1fr]">
            <Panel>
              <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-ink">
                {customer.name}
              </h2>
              <div className="mt-4">
                {customer.phone && (
                  <DataRow label="Telefon">
                    <a
                      href={`tel:${customer.phone.replace(/\s+/g, "")}`}
                      className="text-cta hover:text-cta-hover"
                    >
                      {customer.phone}
                    </a>
                  </DataRow>
                )}
                {customer.email && (
                  <DataRow label="E-mail">
                    <a
                      href={`mailto:${customer.email}`}
                      className="break-all hover:text-cta"
                    >
                      {customer.email}
                    </a>
                  </DataRow>
                )}
                {customer.createdAt && (
                  <DataRow label="Konto założone">
                    {formatBookingDate(customer.createdAt.slice(0, 10))}
                  </DataRow>
                )}
              </div>
            </Panel>

            <div className="space-y-5">
              <Panel>
                <Label>Podsumowanie</Label>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  <Stat label="Nadchodzące" value={customer.stats.upcoming} />
                  <Stat
                    label="Wszystkie rezerwacje"
                    value={customer.stats.total}
                  />
                  <Stat label="Anulowane" value={customer.stats.cancelled} />
                </div>
              </Panel>

              <Panel>
                <Label>Nadchodzące</Label>
                {upcoming.length === 0 ? (
                  <p className="mt-3 text-sm text-muted">
                    Brak zaplanowanych rezerwacji.
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-[#f1e9e8]">
                    {upcoming.map((booking) => (
                      <AdminBookingRow
                        key={booking.id}
                        booking={booking}
                        onCancel={cancel}
                        mode="customer"
                      />
                    ))}
                  </ul>
                )}
              </Panel>

              {history.length > 0 && (
                <Panel>
                  <Label>Historia</Label>
                  <ul className="mt-4 divide-y divide-[#f1e9e8]">
                    {history.map((booking) => (
                      <AdminBookingRow
                        key={booking.id}
                        booking={booking}
                        onCancel={cancel}
                        mode="customer"
                      />
                    ))}
                  </ul>
                </Panel>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
