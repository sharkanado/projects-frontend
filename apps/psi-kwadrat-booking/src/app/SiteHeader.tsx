import { useState } from "react";
import { useAuth } from "@/domains/auth";
import { ROUTES } from "@/domains/site/config";
import { NavDrawer, type NavItem } from "@/shared/layout/NavDrawer";
import { TopBar } from "@/shared/layout/TopBar";
import { usePathname } from "@/shared/layout/usePathname";

const PUBLIC_ITEMS = [
  { key: "home", label: "Strona główna", path: ROUTES.home },
  { key: "pricing", label: "Cennik", path: ROUTES.pricing },
  { key: "about", label: "O nas", path: ROUTES.about },
  { key: "events", label: "Kalendarium", path: ROUTES.events },
  { key: "contact", label: "Kontakt", path: ROUTES.contact },
];

const PRIVATE_ITEMS = [
  { key: "bookings", label: "Moje rezerwacje", path: ROUTES.bookings },
  { key: "account", label: "Moje dane", path: ROUTES.account },
];

const ADMIN_ITEMS = [{ key: "admin", label: "Panel", path: ROUTES.admin }];

function isActive(pathname: string, path: string): boolean {
  return path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);
}

/** Top bar + mobile drawer. Interactive island: the menu depends on the login. */
export function SiteHeader({ initialPath }: { initialPath: string }) {
  const pathname = usePathname(initialPath);
  const { user, isAdmin } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const items = user
    ? [...PUBLIC_ITEMS, ...PRIVATE_ITEMS, ...(isAdmin ? ADMIN_ITEMS : [])]
    : PUBLIC_ITEMS;

  const navItems: NavItem[] = items.map((item) => ({
    key: item.key,
    label: item.label,
    href: item.path,
    active: isActive(pathname, item.path),
  }));

  return (
    <>
      <TopBar
        items={navItems}
        homePath={ROUTES.home}
        bookPath={ROUTES.book}
        onMenuClick={() => setDrawerOpen(true)}
      />
      <NavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={navItems}
      />
    </>
  );
}
