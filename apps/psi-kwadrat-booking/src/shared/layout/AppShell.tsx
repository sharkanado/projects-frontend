import { useState, type ReactNode } from "react";
import { Footer, type FooterLink } from "@/shared/layout/Footer";
import { NavDrawer, type NavItem } from "@/shared/layout/NavDrawer";
import { TopBar } from "@/shared/layout/TopBar";

type AppShellProps = {
  navItems: NavItem[];
  homePath: string;
  bookPath: string;
  footerLinks: FooterLink[];
  contactLine: string;
  hoursLine: string;
  children: ReactNode;
};

export function AppShell({
  navItems,
  homePath,
  bookPath,
  footerLinks,
  contactLine,
  hoursLine,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar
        items={navItems}
        homePath={homePath}
        bookPath={bookPath}
        onMenuClick={() => setDrawerOpen(true)}
      />
      <NavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={navItems}
      />
      <div className="flex-1">{children}</div>
      <Footer
        links={footerLinks}
        contactLine={contactLine}
        hoursLine={hoursLine}
        bookPath={bookPath}
      />
    </div>
  );
}
