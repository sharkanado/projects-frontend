import { useState } from "react";
import { Link } from "react-router-dom";
import { useCustomers } from "@/domains/admin/hooks/useCustomers";
import type { AdminCustomer } from "@/domains/admin/types";
import { formatBookingDate } from "@/domains/bookings";
import { ROUTES } from "@/domains/site/config";
import { FIELD_CLASS, Label, Panel, Tag } from "@/shared/ui";

function matches(customer: AdminCustomer, query: string): boolean {
  if (!query) {
    return true;
  }
  const haystack =
    `${customer.name} ${customer.phone ?? ""} ${customer.email ?? ""}`.toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export function customerPath(uid: string): string {
  return `${ROUTES.admin}/klienci/${encodeURIComponent(uid)}`;
}

export function CustomersTab() {
  const { customers, loading, error, reload } = useCustomers();
  const [query, setQuery] = useState("");

  const visible = customers.filter((customer) =>
    matches(customer, query.trim()),
  );

  return (
    <div className="space-y-6">
      <Panel className="!p-4 sm:!p-5">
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
      </Panel>

      {loading && <p className="text-muted">Wczytywanie klientów...</p>}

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
          {customers.length === 0
            ? "Nikt jeszcze nie założył konta."
            : query.trim()
              ? `Znaleziono: ${visible.length} z ${customers.length}.`
              : `Zarejestrowani klienci: ${customers.length}.`}
        </p>
      )}

      {visible.length > 0 && (
        <Panel className="!p-2 sm:!p-3">
          <ul className="divide-y divide-[#f1e9e8]">
            {visible.map((customer) => (
              <li key={customer.uid}>
                <Link
                  to={customerPath(customer.uid)}
                  className="grid gap-2 rounded-xl px-3 py-3.5 transition-colors hover:bg-cta-soft sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-ink">{customer.name}</p>
                    <p className="mt-0.5 flex flex-wrap gap-x-4 text-[13px] text-muted">
                      {customer.phone && <span>{customer.phone}</span>}
                      {customer.email && (
                        <span className="break-all">{customer.email}</span>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted sm:justify-end">
                    {customer.stats.upcoming > 0 && (
                      <Tag tone="green">
                        Nadchodzące: {customer.stats.upcoming}
                      </Tag>
                    )}
                    <span>Rezerwacje: {customer.stats.total}</span>
                    {customer.stats.lastBookingDate && (
                      <span>
                        ostatnia:{" "}
                        {formatBookingDate(customer.stats.lastBookingDate)}
                      </span>
                    )}
                    <span aria-hidden="true" className="text-cta">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
