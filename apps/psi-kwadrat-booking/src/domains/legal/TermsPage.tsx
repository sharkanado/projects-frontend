import { BUSINESS, ROUTES, isPlaceholder } from "@/domains/site/config";
import {
  LegalDocument,
  LegalList,
  Todo,
  type LegalSection,
} from "./LegalDocument";

const sections: LegalSection[] = [
  {
    heading: "Postanowienia ogólne",
    body: (
      <>
        <p>
          Regulamin określa zasady korzystania z serwisu internetowego{" "}
          {BUSINESS.name} i wynajmu salki treningowej dla psów pod adresem{" "}
          {BUSINESS.address}.
        </p>
        <p>
          Usługodawcą jest{" "}
          {isPlaceholder(BUSINESS.legalName) ? (
            <Todo>pełna nazwa firmy</Todo>
          ) : (
            BUSINESS.legalName
          )}
          , NIP {isPlaceholder(BUSINESS.nip) ? <Todo>NIP</Todo> : BUSINESS.nip}
          , kontakt:{" "}
          {isPlaceholder(BUSINESS.email) ? (
            <Todo>e-mail</Todo>
          ) : (
            BUSINESS.email
          )}
          {", "}
          {isPlaceholder(BUSINESS.phone) ? (
            <Todo>telefon</Todo>
          ) : (
            BUSINESS.phone
          )}
          .
        </p>
        <p>
          Rezerwacji może dokonać osoba pełnoletnia, będąca konsumentem lub
          przedsiębiorcą.
        </p>
      </>
    ),
  },
  {
    heading: "Konto użytkownika",
    body: (
      <LegalList
        items={[
          "Rezerwacja wymaga założenia darmowego konta (imię, nazwisko, telefon, e-mail, hasło).",
          "Podajesz prawdziwe dane i chronisz hasło przed osobami trzecimi.",
          "Konto możesz usunąć w dowolnej chwili, pisząc do nas. Dane niezbędne do rozliczeń zachowujemy zgodnie z polityką prywatności.",
          "Usługa założenia konta jest świadczona drogą elektroniczną na czas nieokreślony i możesz z niej zrezygnować w każdej chwili.",
        ]}
      />
    ),
  },
  {
    heading: "Rezerwacja terminu",
    body: (
      <LegalList
        items={[
          `Rezerwujesz pełne godziny, od 06:00 do 24:00 (ostatnia godzina zaczyna się o 23:00), do ${BUSINESS.bookingWindowDays} dni naprzód.`,
          "Możesz zarezerwować jedną godzinę lub kilka godzin pod rząd.",
          "Umowa najmu zostaje zawarta w chwili wyświetlenia potwierdzenia rezerwacji. Termin zajmuje pierwsza osoba, której rezerwacja została zapisana w systemie.",
          "W zakładce „Moje rezerwacje” widzisz swoje rezerwacje i możesz je odwołać.",
          "Zastrzegamy prawo do blokowania terminów (np. na wydarzenia lub prace w salce). Jeśli odwołamy potwierdzoną rezerwację, nie ponosisz kosztów, a wpłacone środki zwracamy.",
        ]}
      />
    ),
  },
  {
    heading: "Cena i płatność",
    body: (
      <>
        <p>
          Cena wynajmu to {BUSINESS.pricePerHour} zł za godzinę{" "}
          <Todo>brutto / netto, informacja o VAT</Todo>. Cena obejmuje
          całą salkę ({BUSINESS.areaM2} m²) i wyposażenie: sprzęt do
          noseworku, fitnessu i obediencji, bieżnię, lustra oraz kącik z
          napojami.
        </p>
        <p>
          Sposób płatności:{" "}
          {isPlaceholder(BUSINESS.paymentInfo) ? (
            <Todo>płatność na miejscu / online</Todo>
          ) : (
            BUSINESS.paymentInfo
          )}
          . Po uruchomieniu płatności online zamówienie wymaga kliknięcia
          przycisku jednoznacznie informującego o obowiązku zapłaty.
        </p>
        <p>
          Na życzenie wystawiamy fakturę. Zgłoś to przed terminem rezerwacji.
        </p>
      </>
    ),
  },
  {
    heading: "Odwołanie rezerwacji",
    body: (
      <p>
        {isPlaceholder(BUSINESS.cancellationPolicy) ? (
          <Todo>
            do ilu godzin przed terminem można odwołać rezerwację bezpłatnie i
            co się dzieje po tym terminie
          </Todo>
        ) : (
          BUSINESS.cancellationPolicy
        )}
      </p>
    ),
  },
  {
    heading: "Prawo odstąpienia od umowy",
    body: (
      <>
        <p>
          Wynajem salki na ustalony dzień i godziny jest usługą związaną z
          wypoczynkiem i rozrywką, świadczoną w określonym terminie. Zgodnie z
          art. 38 pkt 12 ustawy o prawach konsumenta konsumentowi nie
          przysługuje w takim przypadku ustawowe prawo odstąpienia od umowy
          zawartej na odległość w ciągu 14 dni.
        </p>
        <p>
          Możliwość odwołania rezerwacji opisuje punkt 5. To nasza zasada
          handlowa, a nie ustawowe prawo odstąpienia.
        </p>
      </>
    ),
  },
  {
    heading: "Zasady korzystania z salki",
    body: (
      <LegalList
        items={[
          "Pies jest pod Twoją opieką przez cały czas rezerwacji. Odpowiadasz za jego zachowanie i za szkody, które wyrządzi.",
          "Do salki wchodzą psy zdrowe, zaszczepione zgodnie z obowiązującymi przepisami i niewykazujące agresji wobec ludzi.",
          <>
            Liczba psów w jednej rezerwacji:{" "}
            {isPlaceholder(BUSINESS.maxDogs) ? (
              <Todo>maksymalna liczba psów</Todo>
            ) : (
              BUSINESS.maxDogs
            )}
            .
          </>,
          "Sprzątasz po swoim psie i zostawiasz salkę w stanie, w jakim ją zastałeś.",
          "Kończysz zajęcia o pełnej godzinie, bo kolejna osoba wchodzi punktualnie.",
          "Korzystasz ze sprzętu zgodnie z jego przeznaczeniem i zgłaszasz uszkodzenia.",
          "Salka jest monitorowana kamerami (szczegóły w polityce prywatności). Nie nagrywasz innych osób bez ich zgody.",
          "Korzystasz z salki na własną odpowiedzialność. Nie odpowiadamy za wypadki wynikłe z zachowania psów lub niezgodnego z przeznaczeniem użycia sprzętu, w granicach dozwolonych przez prawo.",
          <>
            Ubezpieczenie OC właściciela psa:{" "}
            <Todo>wymagane / zalecane / nie dotyczy</Todo>.
          </>,
        ]}
      />
    ),
  },
  {
    heading: "Reklamacje",
    body: (
      <>
        <p>
          Reklamację możesz zgłosić e-mailem lub telefonicznie na dane z punktu
          1. Podaj imię, nazwisko, termin rezerwacji i opis problemu. Odpowiemy
          w ciągu 14 dni.
        </p>
        <p>
          Konsument może skorzystać z pozasądowych sposobów rozpatrywania
          sporów, np. mediacji lub pomocy powiatowego (miejskiego) rzecznika
          konsumentów, a także złożyć wniosek do Wojewódzkiego Inspektoratu
          Inspekcji Handlowej. Informacje znajdziesz na stronie uokik.gov.pl.
        </p>
      </>
    ),
  },
  {
    heading: "Wymagania techniczne i odpowiedzialność za serwis",
    body: (
      <>
        <p>
          Do korzystania z serwisu potrzebujesz urządzenia z dostępem do
          internetu, aktualnej przeglądarki z włączoną obsługą JavaScript i
          adresu e-mail.
        </p>
        <p>
          Dokładamy starań, by serwis działał nieprzerwanie, ale mogą
          wystąpić przerwy techniczne. Zakazane jest dostarczanie treści
          bezprawnych oraz działania zakłócające pracę serwisu.
        </p>
      </>
    ),
  },
  {
    heading: "Dane osobowe i cookies",
    body: (
      <p>
        Zasady przetwarzania danych opisuje{" "}
        <a
          href={ROUTES.privacy}
          className="font-semibold text-cta underline underline-offset-4"
        >
          Polityka prywatności
        </a>
        , a pliki cookies{" "}
        <a
          href={ROUTES.cookies}
          className="font-semibold text-cta underline underline-offset-4"
        >
          Informacja o plikach cookies
        </a>
        .
      </p>
    ),
  },
  {
    heading: "Postanowienia końcowe",
    body: (
      <LegalList
        items={[
          "Regulamin podlega prawu polskiemu. Wobec konsumentów nie wyłącza to ochrony wynikającej z bezwzględnie obowiązujących przepisów państwa ich zamieszkania.",
          "Możemy zmienić regulamin z ważnych powodów (zmiana przepisów, zakresu usług). Zmiany nie dotyczą rezerwacji potwierdzonych przed ich wejściem w życie.",
          "O zmianie poinformujemy na stronie z co najmniej 7-dniowym wyprzedzeniem.",
        ]}
      />
    ),
  },
];

export function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Zasady"
      title="Regulamin"
      intro="Jak działa rezerwacja salki, płatność, odwoływanie terminów i korzystanie z miejsca."
      updated="[DO UZUPEŁNIENIA: data publikacji]"
      sections={sections}
    />
  );
}
