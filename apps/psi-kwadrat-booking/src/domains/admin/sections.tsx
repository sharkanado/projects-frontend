import type { ReactNode } from "react";
import { AdminEventsTab } from "@/domains/admin/components/AdminEventsTab";
import { AdminBlocksTab } from "@/domains/admin/components/AdminBlocksTab";
import { AdminBookingsTab } from "@/domains/admin/components/AdminBookingsTab";
import { CustomerPage } from "@/domains/admin/components/CustomerPage";
import { CustomersTab } from "@/domains/admin/components/CustomersTab";

export type AdminSection = {
  /** URL segment under /admin, e.g. "rezerwacje" -> /admin/rezerwacje. */
  path: string;
  /** Text in the menu. */
  label: string;
  /** Heading shown above the section's content. */
  title: string;
  /** One line under the heading. */
  description: string;
  /**
   * Renders the section. `rest` is the URL after the section segment, split on
   * "/": empty for the landing page, e.g. ["abc123"] for /admin/klienci/abc123.
   */
  render: (rest: string[]) => ReactNode;
};

/**
 * The admin panel menu. To add a feature (for example Karnety):
 *   1. build its page component(s) under src/domains/admin/components,
 *   2. add one entry here,
 *   3. add the API routes under src/pages/api/admin/.
 * The menu, routing and active state are generated from this list.
 */
export const ADMIN_SECTIONS: AdminSection[] = [
  {
    path: "rezerwacje",
    label: "Rezerwacje",
    title: "Rezerwacje",
    description:
      "Wszystkie rezerwacje klientów. Możesz je przeszukać i anulować.",
    render: () => <AdminBookingsTab />,
  },
  {
    path: "blokady",
    label: "Blokady terminów",
    title: "Blokady terminów",
    description:
      "Zablokuj godziny, całe dni lub dłuższe okresy, np. urlop czy święta.",
    render: () => <AdminBlocksTab />,
  },
  {
    path: "klienci",
    label: "Klienci",
    title: "Klienci",
    description:
      "Osoby, które założyły konto. Wejdź w klienta, aby zobaczyć jego rezerwacje.",
    render: ([uid]) => (uid ? <CustomerPage uid={uid} /> : <CustomersTab />),
  },
  {
    path: "kalendarium",
    label: "Kalendarium",
    title: "Kalendarium",
    description:
      "Wydarzenia widoczne dla wszystkich na stronie „Kalendarium”: seminaria, warsztaty i inne.",
    render: () => <AdminEventsTab />,
  },
];
