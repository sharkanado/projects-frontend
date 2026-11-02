import {
  Container,
  PageHeader,
  PhotoSlot,
  Value,
} from "@/domains/site/components/ui";
import { BUSINESS, PLACEHOLDER } from "@/domains/site/config";
import { IMAGES } from "@/domains/site/images";
import { usePageTitle } from "@/domains/site/usePageTitle";
import { Label, Notice, Panel, Tag } from "@/shared/ui";

const RULES = [
  "Pies pozostaje pod Twoją opieką przez cały czas rezerwacji.",
  "Prosimy o sprzątanie po swoim psie.",
  `Szczepienia i ubezpieczenie: ${PLACEHOLDER}`,
  "Kończymy o pełnej godzinie, by kolejna osoba mogła wejść punktualnie.",
];

const EQUIPMENT_TAGS = [
  { label: "Nosework", tone: "green" },
  { label: "Fitness", tone: "yellow" },
  { label: "Obedience", tone: "indigo" },
  { label: "Bieżnia", tone: "red" },
  { label: "Duże lustra", tone: "teal" },
] as const;

export function AboutPage() {
  usePageTitle("O nas");

  return (
    <>
      <PageHeader
        eyebrow="Poznaj Psi Kwadrat"
        title={
          <>
            Miejsce stworzone
            <br />
            dla Waszego treningu.
          </>
        }
        intro="Kameralna, kryta salka w Łodzi. Dobra przestrzeń na pracę, zabawę i budowanie relacji z psem — w Waszym tempie."
      />

      <Container className="space-y-6 pt-8 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          <PhotoSlot
            image={IMAGES.play}
            aspect="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[320px]"
            radius="rounded-[18px]"
          />
          <Panel className="sm:!p-8">
            <Label>Wasza przestrzeń</Label>
            <h2 className="mt-2 font-display text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em] text-ink">
              {BUSINESS.areaM2} m² tylko dla Was
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Przez cały czas wynajmu salka jest do Waszej wyłącznej dyspozycji.
              Bez obcych psów i tłumu. Wybieracie aktywność, sprzęt czeka na
              miejscu.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {EQUIPMENT_TAGS.map((tag) => (
                <li key={tag.label}>
                  <Tag tone={tag.tone}>{tag.label}</Tag>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] leading-6 text-muted">
              Na miejscu: {BUSINESS.equipment.join(", ")}.
            </p>
          </Panel>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-2">
          <Panel className="sm:!p-8">
            <h2 className="font-display text-lg font-bold text-ink">
              Korzystajcie swobodnie
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              {RULES.map((rule) => (
                <li key={rule} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 text-cta">
                    ✓
                  </span>
                  <span>
                    {rule.includes(PLACEHOLDER) ? (
                      <>
                        {rule.replace(PLACEHOLDER, "")}
                        <Value>{PLACEHOLDER}</Value>
                      </>
                    ) : (
                      rule
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <PhotoSlot
            image={IMAGES.enrichment}
            aspect="aspect-[4/3]"
            radius="rounded-[18px]"
          />
        </div>

        <Notice>
          Naszą historię uzupełnimy, gdy będziemy mieć gotowe kilka słów od
          właścicieli Psi Kwadrat.
        </Notice>
      </Container>
    </>
  );
}
