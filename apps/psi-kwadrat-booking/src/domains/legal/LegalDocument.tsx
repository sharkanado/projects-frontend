import type { ReactNode } from "react";
import { Container, PageHeader } from "@/domains/site/components/ui";
import { Notice, Panel } from "@/shared/ui";

export type LegalSection = { heading: string; body: ReactNode };

/** Inline marker for a fact the owner still has to supply. */
export function Todo({ children }: { children: string }) {
  return (
    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-sm font-medium text-amber-900">
      [DO UZUPEŁNIENIA: {children}]
    </span>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1.5 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Shared layout for the privacy policy, terms and cookie information. */
export function LegalDocument({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <Container className="pt-8 pb-20">
        <div className="max-w-[790px] space-y-5">
          <Notice>
            Wersja robocza do weryfikacji prawnej. Przed uruchomieniem uzupełnij
            wyróżnione pola i usuń tę informację.
          </Notice>
          <Panel className="sm:!p-8">
            <p className="text-xs text-muted">Obowiązuje od: {updated}</p>
            <div className="mt-2 divide-y divide-line">
              {sections.map((section, index) => (
                <section key={section.heading} className="py-5">
                  <h2 className="font-display text-lg font-bold text-ink">
                    {index + 1}. {section.heading}
                  </h2>
                  <div className="mt-2 space-y-2 text-sm leading-7 text-muted">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </Panel>
        </div>
      </Container>
    </>
  );
}
