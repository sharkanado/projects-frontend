import { useLocation, useNavigate } from "react-router-dom";
import type { NavItem } from "@/shared/layout";

export type AppPage = "zarezerwuj" | "rezerwacje" | "dane";

export const APP_ROUTES: Record<AppPage, string> = {
  zarezerwuj: "/zarezerwuj-termin",
  rezerwacje: "/rezerwacje",
  dane: "/dane",
};

const NAV_LABELS: Record<AppPage, string> = {
  zarezerwuj: "Zarezerwuj Termin",
  rezerwacje: "Moje Rezerwacje",
  dane: "Moje Dane",
};

export function useAppNavigation(): { navItems: NavItem[] } {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: NavItem[] = (Object.keys(APP_ROUTES) as AppPage[]).map(
    (page) => ({
      key: page,
      label: NAV_LABELS[page],
      active: location.pathname === APP_ROUTES[page],
      onSelect: () => navigate(APP_ROUTES[page]),
    }),
  );

  return { navItems };
}
