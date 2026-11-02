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
   * Pages of this section, relative to /admin. The first one is the section's
   * landing page; add detail pages (e.g. "klienci/:uid") after it.
   */
  routes: { path: string; element: ReactNode }[];
};

/**
 * The admin panel menu. To add a feature (for example Karnety):
 *   1. build its page component(s) under src/domains/admin/components,
 *   2. add one entry here,
 *   3. add the API routes under /api/admin in the API's adminRoutes.ts.
 * The menu, routing and active state are generated from this list.
 */
export const ADMIN_SECTIONS: AdminSection[] = [
  {
    path: "rezerwacje",
    label: "Rezerwacje",
    title: "Rezerwacje",
    description:
      "Wszystkie rezerwacje klientów. Możesz je przeszukać i anulować.",
    routes: [{ path: "rezerwacje", element: <AdminBookingsTab /> }],
  },
  {
    path: "blokady",
    label: "Blokady terminów",
    title: "Blokady terminów",
    description:
      "Zablokuj godziny, całe dni lub dłuższe okresy, np. urlop czy święta.",
    routes: [{ path: "blokady", element: <AdminBlocksTab /> }],
  },
  {
    path: "klienci",
    label: "Klienci",
    title: "Klienci",
    description:
      "Osoby, które założyły konto. Wejdź w klienta, aby zobaczyć jego rezerwacje.",
    routes: [
      { path: "klienci", element: <CustomersTab /> },
      { path: "klienci/:uid", element: <CustomerPage /> },
    ],
  },
  {
    path: "kalendarium",
    label: "Kalendarium",
    title: "Kalendarium",
    description:
      "Wydarzenia widoczne dla wszystkich na stronie „Kalendarium”: seminaria, warsztaty i inne.",
    routes: [{ path: "kalendarium", element: <AdminEventsTab /> }],
  },
];
