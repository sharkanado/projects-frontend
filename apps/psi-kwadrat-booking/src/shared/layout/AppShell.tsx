import { useState, type ReactNode } from "react";
import { TopBar } from "@/shared/layout/TopBar";
import { NavDrawer, type NavItem } from "@/shared/layout/NavDrawer";

type AppShellProps = {
  navItems: NavItem[];
  children: ReactNode;
};

export function AppShell({ navItems, children }: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar onMenuClick={() => setDrawerOpen(true)} />
      <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} items={navItems} />
      {children}
    </div>
  );
}
