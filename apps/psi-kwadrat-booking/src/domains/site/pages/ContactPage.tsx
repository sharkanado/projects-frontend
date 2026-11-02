import {
  Container,
  CtaLink,
  PageHeader,
  Value,
} from "@/domains/site/components/ui";
import { BUSINESS, ROUTES } from "@/domains/site/config";
import { usePageTitle } from "@/domains/site/usePageTitle";
import { Arrow, DataRow, Label, Panel, buttonClass } from "@/shared/ui";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`;

export function ContactPage() {
  usePageTitle("Kontakt");

  const [street = "", ...rest] = BUSINESS.address.split(",");
  const city = rest.join(",").trim();

  return (
    <>
      <PageHeader
        eyebrow="Jesteśmy w Łodzi"
        title={
          <>
            Do zobaczenia
            <br />
            na treningu.
          </>
        }
        intro="Masz pytanie przed rezerwacją? Sprawdź, gdzie nas znaleźć i napisz do nas. Wybierz termin online, kiedy będziecie gotowi."
      />

      <Container className="pt-8 pb-20">
        <div className="grid items-stretch gap-5 md:grid-cols-[0.85fr_1.15fr]">
          <Panel className="sm:!p-7">
            <h2 className="font-display text-lg font-bold text-ink">
              Psi Kwadrat
            </h2>
            <div className="mt-4">
              <DataRow label="Adres">
                {street}
                <br />
                {city}
              </DataRow>
              <DataRow label="Rezerwacje">
                <span className="inline-block first-letter:uppercase">
                  {BUSINESS.openingHours}
                </span>
              </DataRow>
              <DataRow label="Telefon">
                <Value>{BUSINESS.phone}</Value>
              </DataRow>
              <DataRow label="E-mail">
                <Value>{BUSINESS.email}</Value>
              </DataRow>
            </div>
            <p className="mt-2 text-xs leading-6 text-muted">
              Dojazd i parking: <Value>{BUSINESS.directions}</Value>
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className={buttonClass("primary", "md", "mt-5")}
            >
              Otwórz mapę <Arrow />
            </a>
          </Panel>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Otwórz adres w Mapach Google"
            className="map-card relative min-h-[300px] overflow-hidden rounded-[18px]"
          >
            <span className="absolute top-[46%] left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 -rotate-45 place-items-center rounded-[50%_50%_50%_0] border-[5px] border-white bg-cta text-white shadow-[0_5px_16px_rgba(40,29,29,0.25)]">
              <span className="rotate-45 text-xl">⌖</span>
            </span>
            <span className="absolute top-[64%] left-1/2 -translate-x-1/2 rounded-[10px] bg-white px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap text-ink shadow-[0_5px_16px_rgba(40,29,29,0.1)]">
              Psi Kwadrat · Łódź
            </span>
          </a>
        </div>

        <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-cta-soft px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Label>Macie już pomysł na trening?</Label>
            <p className="mt-1 font-display text-base font-bold text-ink">
              Wybierzcie Waszą godzinę.
            </p>
          </div>
          <CtaLink to={ROUTES.book}>Zarezerwuj termin</CtaLink>
        </div>
      </Container>
    </>
  );
}
