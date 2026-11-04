import { BUSINESS, ROUTES, isPlaceholder } from "@/domains/site/config";
import {
  LegalDocument,
  LegalList,
  Todo,
  type LegalSection,
} from "./LegalDocument";

const sections: LegalSection[] = [
  {
    heading: "Administrator danych",
    body: (
      <>
        <p>
          Administratorem Twoich danych osobowych jest{" "}
          {isPlaceholder(BUSINESS.legalName) ? (
            <Todo>pełna nazwa firmy</Todo>
          ) : (
            BUSINESS.legalName
          )}{" "}
          (marka {BUSINESS.name}), NIP{" "}
          {isPlaceholder(BUSINESS.nip) ? <Todo>NIP</Todo> : BUSINESS.nip},
          adres: {BUSINESS.address}.
        </p>
        <p>
          Kontakt w sprawach danych osobowych:{" "}
          {isPlaceholder(BUSINESS.email) ? (
            <Todo>adres e-mail</Todo>
          ) : (
            BUSINESS.email
          )}
          .
        </p>
      </>
    ),
  },
  {
    heading: "Jakie dane zbieramy",
    body: (
      <>
        <p>Przy zakładaniu konta i rezerwacji przetwarzamy:</p>
        <LegalList
          items={[
            "imię i nazwisko, numer telefonu, adres e-mail,",
            "hasło (przechowujemy wyłącznie jego bezpieczny skrót, nie widzimy hasła),",
            "dane rezerwacji: data, godziny, cena, status, data utworzenia i ewentualnego odwołania,",
            "dane potrzebne do rozliczenia płatności i wystawienia faktury, jeśli o nią poprosisz,",
            "wizerunek zarejestrowany przez kamery w salce (patrz punkt „Monitoring wizyjny”),",
            "dane techniczne zapisywane w logach serwera (adres IP, czas żądania), potrzebne do bezpieczeństwa i działania serwisu.",
          ]}
        />
        <p>
          Podanie danych jest dobrowolne, ale bez nich nie możemy założyć konta
          ani przyjąć rezerwacji.
        </p>
      </>
    ),
  },
  {
    heading: "Cele i podstawy prawne",
    body: (
      <LegalList
        items={[
          "założenie i prowadzenie konta oraz obsługa rezerwacji, kontakt w sprawie terminu: wykonanie umowy (art. 6 ust. 1 lit. b RODO),",
          "wystawianie dokumentów księgowych i rozliczenia podatkowe: obowiązek prawny (art. 6 ust. 1 lit. c RODO),",
          "ustalenie, dochodzenie i obrona przed roszczeniami, zapewnienie bezpieczeństwa serwisu, zapobieganie nadużyciom: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO),",
          "przypominanie o terminie i informacje o zmianach w rezerwacji: wykonanie umowy.",
        ]}
      />
    ),
  },
  {
    heading: "Monitoring wizyjny w salce",
    body: (
      <>
        <p>
          Salka jest objęta monitoringiem wizyjnym. Teren objęty kamerami jest
          oznaczony tabliczkami z piktogramem kamery. Rejestrowany jest
          wizerunek osób przebywających w salce{" "}
          <Todo>potwierdź: tylko obraz, bez dźwięku</Todo>. Kamery nie obejmują
          toalety ani miejsc, w których oczekuje się szczególnej prywatności.
        </p>
        <LegalList
          items={[
            "cel: ochrona mienia i sprzętu, bezpieczeństwo osób i psów oraz ustalanie okoliczności zdarzeń i dochodzenie roszczeń,",
            "podstawa prawna: nasz prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO),",
            <>
              nagrania przechowujemy <Todo>okres, np. 30 dni</Todo>, po czym są
              automatycznie nadpisywane. Nagrania potrzebne jako dowód w
              sprawie przechowujemy do jej zakończenia,
            </>,
            <>
              dostęp do nagrań ma tylko <Todo>kto: właściciel / wskazane osoby</Todo>
              . Nagrania mogą zostać udostępnione organom ścigania lub sądowi na
              ich żądanie,
            </>,
            <>
              system monitoringu obsługuje <Todo>firma serwisowa lub „nie
              dotyczy”, miejsce zapisu nagrań</Todo>,
            </>,
            "masz prawo sprzeciwu wobec monitoringu z przyczyn związanych z Twoją sytuacją. Napisz do nas, a rozpatrzymy sprzeciw, o ile nie ma ważnych podstaw do dalszego przetwarzania.",
          ]}
        />
      </>
    ),
  },
  {
    heading: "Jak długo przechowujemy dane",
    body: (
      <LegalList
        items={[
          "dane konta: do czasu jego usunięcia,",
          "dane rezerwacji i dokumenty księgowe: 5 lat od końca roku podatkowego, w którym powstał obowiązek podatkowy,",
          "dane potrzebne do obrony przed roszczeniami: do upływu terminu przedawnienia roszczeń,",
          "nagrania z monitoringu: patrz punkt „Monitoring wizyjny”,",
          "logi serwera: do 30 dni.",
        ]}
      />
    ),
  },
  {
    heading: "Komu przekazujemy dane",
    body: (
      <>
        <p>
          Dane przekazujemy tylko podmiotom, które pomagają nam prowadzić
          serwis, na podstawie umów powierzenia:
        </p>
        <LegalList
          items={[
            "Google Cloud EMEA Limited / Google LLC: uwierzytelnianie (Firebase Authentication) i baza danych (Cloud Firestore). Lokalizacja bazy: [DO UZUPEŁNIENIA: region UE],",
            <>
              dostawca hostingu serwisu: <Todo>nazwa</Todo>,
            </>,
            <>
              operator płatności online (po ich uruchomieniu):{" "}
              <Todo>Easytools lub inny operator</Todo>,
            </>,
            <>
              biuro rachunkowe: <Todo>nazwa lub „nie dotyczy”</Todo>.
            </>,
          ]}
        />
        <p>
          Google może przetwarzać dane poza Europejskim Obszarem Gospodarczym.
          Odbywa się to na podstawie standardowych klauzul umownych lub
          decyzji Komisji Europejskiej o odpowiednim stopniu ochrony (Data
          Privacy Framework). Dane mogą też zostać udostępnione organom
          publicznym, jeśli wymaga tego prawo.
        </p>
      </>
    ),
  },
  {
    heading: "Twoje prawa",
    body: (
      <>
        <p>Masz prawo do:</p>
        <LegalList
          items={[
            "dostępu do danych i otrzymania ich kopii,",
            "sprostowania danych (większość możesz zmienić sam w zakładce „Moje dane”),",
            "usunięcia danych, ograniczenia przetwarzania i przenoszenia danych,",
            "sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,",
            "wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).",
          ]}
        />
        <p>
          Aby skorzystać z praw, napisz na adres podany w punkcie 1. Odpowiemy
          w ciągu miesiąca. Dane wymagane przepisami podatkowymi możemy
          zachować mimo prośby o usunięcie konta.
        </p>
      </>
    ),
  },
  {
    heading: "Bezpieczeństwo i profilowanie",
    body: (
      <p>
        Połączenie z serwisem jest szyfrowane (HTTPS), a każde żądanie do
        naszego API jest weryfikowane po stronie serwera. Nie podejmujemy
        wobec Ciebie decyzji w sposób zautomatyzowany ani nie profilujemy Cię w
        rozumieniu art. 22 RODO.
      </p>
    ),
  },
  {
    heading: "Pliki cookies i podobne technologie",
    body: (
      <p>
        Zasady opisaliśmy na osobnej stronie:{" "}
        <a
          href={ROUTES.cookies}
          className="font-semibold text-cta underline underline-offset-4"
        >
          Informacja o plikach cookies
        </a>
        . Czcionki serwisu są hostowane na naszym serwerze, więc nie wysyłamy
        Twojego adresu IP do dostawców czcionek.
      </p>
    ),
  },
  {
    heading: "Zmiany polityki",
    body: (
      <p>
        O istotnych zmianach poinformujemy na tej stronie. Aktualna wersja
        zawsze znajduje się pod adresem {ROUTES.privacy}.
      </p>
    ),
  },
];

export function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Twoje dane"
      title="Polityka prywatności"
      intro="Wyjaśniamy, jakie dane zbieramy, po co, jak długo je trzymamy i jakie masz prawa."
      updated="[DO UZUPEŁNIENIA: data publikacji]"
      sections={sections}
    />
  );
}
