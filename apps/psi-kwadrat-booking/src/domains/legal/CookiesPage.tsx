import { ROUTES } from "@/domains/site/config";
import {
  LegalDocument,
  LegalList,
  type LegalSection,
} from "./LegalDocument";

const storage = [
  {
    name: "Firebase Authentication (IndexedDB, klucz firebaseLocalStorageDb)",
    purpose:
      "Utrzymuje Cię zalogowanym i bezpiecznie potwierdza tożsamość w zapytaniach do serwera.",
    kind: "niezbędne",
    time: "do wylogowania",
  },
  {
    name: "psi-kwadrat-cookie-notice (localStorage)",
    purpose:
      "Zapamiętuje, że zamknąłeś informację o cookies.",
    kind: "niezbędne",
    time: "12 miesięcy",
  },
];

const sections: LegalSection[] = [
  {
    heading: "Czym są cookies",
    body: (
      <p>
        Cookies to małe pliki zapisywane w Twojej przeglądarce. Podobne
        mechanizmy to localStorage i IndexedDB. W tej informacji nazywamy je
        wspólnie „cookies”.
      </p>
    ),
  },
  {
    heading: "Czego używamy",
    body: (
      <>
        <p>
          Serwis używa wyłącznie danych niezbędnych do jego działania. Nie
          stosujemy cookies analitycznych, marketingowych ani reklamowych, nie
          osadzamy zewnętrznych narzędzi śledzących i nie ładujemy czcionek z
          serwerów Google. Do zapisywania i odczytu takich danych nie
          potrzebujemy Twojej zgody.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-line text-ink">
                <th className="py-2 pr-4 font-bold">Nazwa</th>
                <th className="py-2 pr-4 font-bold">Cel</th>
                <th className="py-2 pr-4 font-bold">Rodzaj</th>
                <th className="py-2 font-bold">Czas</th>
              </tr>
            </thead>
            <tbody>
              {storage.map((row) => (
                <tr key={row.name} className="border-b border-line align-top">
                  <td className="py-2 pr-4">{row.name}</td>
                  <td className="py-2 pr-4">{row.purpose}</td>
                  <td className="py-2 pr-4">{row.kind}</td>
                  <td className="py-2">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    heading: "Usługi Google przy logowaniu",
    body: (
      <p>
        Logowanie i zakładanie konta obsługuje Firebase Authentication. W tych
        momentach Twoja przeglądarka łączy się z serwerami Google
        (identitytoolkit.googleapis.com, securetoken.googleapis.com), które
        otrzymują m.in. Twój adres IP. Szczegóły znajdziesz w{" "}
        <a
          href={ROUTES.privacy}
          className="font-semibold text-cta underline underline-offset-4"
        >
          Polityce prywatności
        </a>
        .
      </p>
    ),
  },
  {
    heading: "Jeśli dodamy narzędzia opcjonalne",
    body: (
      <p>
        Jeżeli dodamy narzędzia wymagające zgody (np. statystyki lub mapę),
        zapytamy Cię o nią przed ich załadowaniem. Będziesz mógł równie łatwo
        wyrazić zgodę, jak ją odmówić lub później wycofać.
      </p>
    ),
  },
  {
    heading: "Jak zarządzać danymi w przeglądarce",
    body: (
      <>
        <p>
          Możesz w każdej chwili usunąć dane zapisane przez serwis lub
          zablokować ich zapis w ustawieniach przeglądarki. Zablokowanie danych
          niezbędnych uniemożliwi logowanie i rezerwację.
        </p>
        <LegalList
          items={[
            "Chrome: Ustawienia → Prywatność i bezpieczeństwo → Pliki cookie i inne dane witryn,",
            "Firefox: Ustawienia → Prywatność i bezpieczeństwo → Ciasteczka i dane witryn,",
            "Safari: Ustawienia → Prywatność → Zarządzaj danymi witryn,",
            "Edge: Ustawienia → Pliki cookie i uprawnienia witryny.",
          ]}
        />
      </>
    ),
  },
];

export function CookiesPage() {
  return (
    <LegalDocument
      eyebrow="Twoje dane"
      title="Informacja o plikach cookies"
      intro="Z jakich danych zapisywanych w przeglądarce korzystamy i dlaczego."
      updated="[DO UZUPEŁNIENIA: data publikacji]"
      sections={sections}
    />
  );
}
