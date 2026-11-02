import {
  Container,
  CtaLink,
  PageHeader,
  Value,
} from "@/domains/site/components/ui";
import { BUSINESS, ROUTES } from "@/domains/site/config";
import { usePageTitle } from "@/domains/site/usePageTitle";
import { DataRow, Eyebrow, Label, Notice, Panel } from "@/shared/ui";

const FAQ = [
  {
    q: "Czy mogę zarezerwować pół godziny?",
    a: "Rezerwujemy pełne godziny.",
  },
  {
    q: "Czy mogę korzystać ze sprzętu?",
    a: `Tak. Sprzęt do noseworku, fitnessu i obedience, bieżnia mechaniczna oraz lustra są na miejscu.`,
  },
  { q: "Ile psów mogę przyprowadzić?", a: BUSINESS.maxDogs },
  { q: "Czy mogę trenować z trenerem?", a: "[DO UZUPEŁNIENIA]" },
];

export function PricingPage() {
  usePageTitle("Cennik");

  return (
    <>
      <PageHeader
        eyebrow="Prosto i przejrzyście"
        title={
          <>
            Jedna godzina.
            <br />
            Jedna jasna cena.
          </>
        }
        intro={`Wynajmujesz salkę na pełne godziny. Całe ${BUSINESS.areaM2} m² i cały sprzęt są wtedy do Waszej dyspozycji.`}
      />

      <Container className="space-y-12 pt-8 pb-20">
        <div className="grid items-start gap-5 md:grid-cols-[minmax(250px,0.85fr)_1.15fr]">
          <article className="rounded-[18px] border border-[#f5d7d2] bg-cta-soft p-6 sm:p-7">
            <Label>Wynajem salki</Label>
            <p className="mt-2 font-display text-[3.2rem] leading-none font-extrabold tracking-[-0.05em] text-ink">
              <Value>{BUSINESS.pricePerHour}</Value>{" "}
              <small className="text-sm font-medium tracking-normal text-muted">
                zł / godz.
              </small>
            </p>
            <p className="mt-3 text-[13px] leading-6 text-muted">
              Rezerwujesz tyle pełnych godzin, ile potrzebujecie. Bez ukrytych
              opłat.
            </p>
            <CtaLink to={ROUTES.book} className="mt-5">
              Wybierz termin
            </CtaLink>
          </article>

          <Panel>
            <h2 className="font-display text-lg font-bold text-ink">
              W cenie każdej rezerwacji
            </h2>
            <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
              <DataRow label="Przestrzeń">
                {BUSINESS.areaM2} m² na wyłączność
              </DataRow>
              <DataRow label="Nosework">Sprzęt do pracy nosem</DataRow>
              <DataRow label="Aktywność">Fitness i obedience</DataRow>
              <DataRow label="Dodatki">
                Bieżnia, lustra, kącik z napojami
              </DataRow>
            </div>
            <div className="mt-5">
              <Notice>
                Płatności online dodamy później. Płatność:{" "}
                <Value>{BUSINESS.paymentInfo}</Value>. Odwołanie rezerwacji:{" "}
                <Value>{BUSINESS.cancellationPolicy}</Value>.
              </Notice>
            </div>
          </Panel>
        </div>

        <section className="max-w-[790px]">
          <Eyebrow>Masz pytanie?</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-ink">
            Warto wiedzieć
          </h2>
          <Panel className="mt-4 !py-2">
            <div className="divide-y divide-line">
              {FAQ.map((item, index) => (
                <details key={item.q} open={index === 0} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-ink">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="text-xl font-normal text-cta transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    <Value>{item.a}</Value>
                  </p>
                </details>
              ))}
            </div>
          </Panel>
        </section>
      </Container>
    </>
  );
}
