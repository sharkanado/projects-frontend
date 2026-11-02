import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AccountPage } from "@/domains/account";
import { BookingPage } from "@/domains/booking";
import { BookingsPage } from "@/domains/bookings";
import {
  AboutPage,
  BUSINESS,
  ContactPage,
  HomePage,
  PricingPage,
  ROUTES,
} from "@/domains/site";
import { isPlaceholder } from "@/domains/site/config";
import { usePageTitle } from "@/domains/site/usePageTitle";
import { AppShell } from "@/shared/layout";
import { AdminPage } from "@/domains/admin";
import { EventsPage } from "@/domains/events";
import { RequireAdmin } from "@/app/RequireAdmin";
import { RequireAuth } from "@/app/RequireAuth";
import { useAppNavigation } from "@/app/useAppNavigation";

const FOOTER_LINKS = [
  { label: "Strona główna", to: ROUTES.home },
  { label: "Cennik", to: ROUTES.pricing },
  { label: "O nas", to: ROUTES.about },
  { label: "Kalendarium", to: ROUTES.events },
  { label: "Kontakt", to: ROUTES.contact },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Private({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  usePageTitle(title);
  return <RequireAuth>{children}</RequireAuth>;
}

export default function App() {
  const { navItems } = useAppNavigation();
  const contactLine = isPlaceholder(BUSINESS.phone)
    ? "Kontakt: zobacz zakładkę Kontakt"
    : `${BUSINESS.phone} · ${BUSINESS.email}`;

  return (
    <AppShell
      navItems={navItems}
      homePath={ROUTES.home}
      bookPath={ROUTES.book}
      footerLinks={FOOTER_LINKS}
      contactLine={contactLine}
      hoursLine={`Rezerwacje: ${BUSINESS.openingHours}`}
    >
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.pricing} element={<PricingPage />} />
        <Route path={ROUTES.about} element={<AboutPage />} />
        <Route path={ROUTES.events} element={<EventsPage />} />
        <Route path={ROUTES.contact} element={<ContactPage />} />
        <Route
          path={ROUTES.book}
          element={
            <Private title="Zarezerwuj termin">
              <BookingPage />
            </Private>
          }
        />
        <Route
          path={ROUTES.bookings}
          element={
            <Private title="Moje rezerwacje">
              <BookingsPage />
            </Private>
          }
        />
        <Route
          path={ROUTES.account}
          element={
            <Private title="Moje dane">
              <AccountPage />
            </Private>
          }
        />
        <Route
          path={`${ROUTES.admin}/*`}
          element={
            <Private title="Panel salki">
              <RequireAdmin>
                <AdminPage />
              </RequireAdmin>
            </Private>
          }
        />
        <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
      </Routes>
    </AppShell>
  );
}
