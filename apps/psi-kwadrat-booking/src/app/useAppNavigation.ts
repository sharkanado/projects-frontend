import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/domains/auth";
import { ROUTES } from "@/domains/site";
import type { NavItem } from "@/shared/layout";

export const APP_ROUTES = ROUTES;

const PUBLIC_ITEMS = [
  { key: "home", label: "Strona główna", path: ROUTES.home },
  { key: "pricing", label: "Cennik", path: ROUTES.pricing },
  { key: "about", label: "O nas", path: ROUTES.about },
  { key: "contact", label: "Kontakt", path: ROUTES.contact },
];

const PRIVATE_ITEMS = [
  { key: "bookings", label: "Moje rezerwacje", path: ROUTES.bookings },
  { key: "account", label: "Moje dane", path: ROUTES.account },
];

export function useAppNavigation(): { navItems: NavItem[] } {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const items = user ? [...PUBLIC_ITEMS, ...PRIVATE_ITEMS] : PUBLIC_ITEMS;

  const navItems: NavItem[] = items.map((item) => ({
    key: item.key,
    label: item.label,
    active: location.pathname === item.path,
    onSelect: () => navigate(item.path),
  }));

  return { navItems };
}
