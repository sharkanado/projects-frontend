import { Link } from "react-router-dom";
import type { NavItem } from "@/shared/layout/NavDrawer";
import { Arrow, buttonClass } from "@/shared/ui";

type TopBarProps = {
  items: NavItem[];
  homePath: string;
  bookPath: string;
  onMenuClick: () => void;
};

export function TopBar({
  items,
  homePath,
  bookPath,
  onMenuClick,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#fffdfc]/95 backdrop-blur">
      <div
        aria-hidden="true"
        className="h-[5px] bg-[linear-gradient(90deg,#33b5cb,#3d529f_28%,#e65349_54%,#f58b4c_78%,#f6c744)]"
      />
      <div className="border-b border-[#f3e9e7]">
        <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:h-[88px] sm:px-8 lg:px-10">
          <Link
            to={homePath}
            aria-label="Psi Kwadrat - strona główna"
            className="shrink-0"
          >
            <img
              src="/images/logo.webp"
              alt="Psi Kwadrat"
              width={480}
              height={332}
              className="h-[58px] w-auto sm:h-[72px]"
            />
          </Link>

          <nav
            aria-label="Główna nawigacja"
            className="hidden items-center gap-8 lg:flex xl:gap-9"
          >
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={item.onSelect}
                aria-current={item.active ? "page" : undefined}
                className={`text-[13px] font-semibold transition-colors ${
                  item.active ? "text-cta" : "text-[#75717b] hover:text-cta"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to={bookPath}
              className={buttonClass("primary", "sm", "max-sm:hidden")}
            >
              Zarezerwuj termin
              <Arrow />
            </Link>
            <Link
              to={bookPath}
              aria-label="Zarezerwuj termin"
              className="grid h-10 w-10 place-items-center rounded-full bg-cta text-lg text-white sm:hidden"
            >
              ↗
            </Link>
            <button
              type="button"
              onClick={onMenuClick}
              aria-label="Otwórz menu"
              className="rounded-full p-2 text-ink hover:bg-cta-soft lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
