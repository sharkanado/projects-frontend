import type { AdminSection } from "@/domains/admin/sections";
import { ROUTES } from "@/domains/site/config";

/**
 * Section menu of the admin panel. A vertical list next to the content on wide
 * screens; wrapping buttons above it on narrow ones (never a sideways scroll).
 */
export function AdminNav({
  sections,
  current,
}: {
  sections: AdminSection[];
  /** URL segment of the open section. */
  current: string;
}) {
  return (
    <nav
      aria-label="Sekcje panelu"
      className="lg:sticky lg:top-28 lg:self-start"
    >
      <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
        {sections.map((section) => (
          <li key={section.path}>
            <a
              href={`${ROUTES.admin}/${section.path}`}
              aria-current={section.path === current ? "page" : undefined}
              className={`block rounded-full px-4 py-2 text-[13px] font-semibold transition-colors lg:rounded-xl lg:px-4 lg:py-2.5 lg:text-sm ${
                section.path === current
                  ? "bg-cta-soft text-cta"
                  : "text-ink hover:bg-cta-soft hover:text-cta"
              }`}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
