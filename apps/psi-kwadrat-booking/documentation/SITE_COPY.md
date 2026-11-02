---
version: 1.0
updated: 06.10.2026
---

# Site Copy (PL) - Psi Kwadrat

> **Update 09.10.2026:** wording now follows [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md), based on the business's Facebook page. Key changes: the space is an indoor **salka** (35 m²), not a "plac"; "Ty/Twój/Wasz" are capitalised; price is 60 zł/h, full hours only; this site is the only booking point (never mention other platforms). Where this file and the guidelines disagree, the guidelines win. The live copy is in `src/domains/site`.


Written with the `copyman` rules: clear over clever, benefits over features, specific over vague, no exclamation points, no invented stats or testimonials. `[DO UZUPEŁNIENIA]` = fact needed from the owner.

**Voice:** friendly-professional, warm, calm, direct. Speak to the owner as "Ty" (capitalised only in direct mail; on the site use lowercase "ty/Twój"). Short sentences.
**Primary action on every page:** Zarezerwuj termin -> `/zarezerwuj-termin`.

---

## Navigation

Strona główna · Cennik · O nas · Kontakt · **Zarezerwuj termin** (button)
Logged in: Moje rezerwacje · Moje dane

## Home (`/`)

### Above the fold

- **Headline:** Prywatny plac treningowy tylko dla Ciebie i Twojego psa
- **Subhead:** Rezerwujesz pełne godziny, wchodzisz do krytego pomieszczenia i trenujesz bez rozpraszaczy.
- **CTA:** Zarezerwuj termin
- **Secondary CTA:** Zobacz cennik

_Alternatives_

1. Trening bez obcych psów i tłumu. Zarezerwuj plac na godzinę. (names the pain: other dogs)
2. Plac dla Twojego psa na wyłączność. Wybierz dzień i godziny. (names the offer: exclusivity)
3. Spokojne miejsce do treningu psa, kiedy tylko potrzebujesz. (names the freedom)

### Benefits (one idea each)

| Heading | Text |
| --- | --- |
| Tylko Ty i Twój pies | W Twoim terminie nikt inny nie korzysta z placu. Pies skupia się na Tobie, nie na otoczeniu. |
| Rezerwacja na pełne godziny | Wybierasz jedną godzinę lub kilka godzin pod rząd. Plan treningu układasz sam. |
| Kryte pomieszczenie [DO UZUPEŁNIENIA: metraż, nawierzchnia, ogrzewanie/klimatyzacja, oświetlenie] | [DO UZUPEŁNIENIA] |
| Rezerwacja w kilka minut | Dzień, godziny, potwierdzenie. Bez dzwonienia i czekania na odpowiedź. |

### How it works

1. **Wybierz dzień** - Rezerwować możesz do 30 dni naprzód.
2. **Zaznacz godziny** - Przeciągnij po godzinach, które chcesz zająć.
3. **Przyjdź i trenuj** - Plac czeka na Ciebie o wybranej porze. [DO UZUPEŁNIENIA: dostęp/klucz/kod]

### Pricing teaser

- **Heading:** Jedna godzina, jedna cena
- **Text:** [DO UZUPEŁNIENIA: cena] za godzinę. Rezerwujesz kilka godzin, płacisz za każdą pełną godzinę.
- **CTA:** Zobacz cały cennik

### Final CTA

- **Heading:** Wybierz termin dla siebie i psa
- **Text:** Zajmie to kilka minut. Kalendarz pokazuje dostępne godziny na najbliższe 30 dni.
- **CTA:** Zarezerwuj termin

### Meta

- **Title:** Wynajem placu treningowego dla psów | Psi Kwadrat
- **Description:** Prywatny plac do treningu psa na godziny. Sprawdź cennik, wybierz termin i zarezerwuj online.

## Cennik (`/cennik`)

- **H1:** Cennik
- **Intro:** Płacisz za pełne godziny. Bez ukrytych opłat.
- **Card:** 1 godzina - 60 zł (the only price shown; no other rates)
- **What's included:** [DO UZUPEŁNIENIA: np. woda, oświetlenie, przeszkody]
- **Płatność:** [DO UZUPEŁNIENIA]. Płatności online dodamy później.
- **Odwołanie rezerwacji:** [DO UZUPEŁNIENIA: do ilu godzin przed terminem]
- **FAQ**
  - Czy mogę zarezerwować pół godziny? - Nie. Rezerwujemy tylko pełne godziny.
  - Ile psów mogę przyprowadzić? - [DO UZUPEŁNIENIA]
  - Czy mogę trenować z trenerem? - [DO UZUPEŁNIENIA]
- **CTA:** Zarezerwuj termin
- **Meta title:** Cennik wynajmu placu dla psów | Psi Kwadrat

## O nas (`/o-nas`)

- **H1:** Miejsce stworzone do treningu
- **Story:** [DO UZUPEŁNIENIA: kim jesteś, dlaczego powstał plac. 2-3 zdania, prawdziwa historia]
- **Plac:** [DO UZUPEŁNIENIA: opis pomieszczenia, wyposażenie]
- **Zasady korzystania**
  - Pies pod Twoją opieką przez cały czas rezerwacji
  - Sprzątasz po swoim psie
  - Szczepienia i ubezpieczenie: [DO UZUPEŁNIENIA]
  - Kończysz o pełnej godzinie, kolejna osoba wchodzi punktualnie
- **CTA:** Zarezerwuj termin
- **Meta title:** O nas | Psi Kwadrat

## Kontakt (`/kontakt`)

- **H1:** Kontakt
- **Intro:** Masz pytanie przed rezerwacją? Napisz lub zadzwoń.
- **Telefon:** [DO UZUPEŁNIENIA]
- **E-mail:** [DO UZUPEŁNIENIA]
- **Adres:** [DO UZUPEŁNIENIA] + mapa
- **Dojazd i parking:** [DO UZUPEŁNIENIA]
- **Godziny rezerwacji:** codziennie 06:00-23:00 (zgodnie z kalendarzem)
- **CTA:** Zarezerwuj termin
- **Meta title:** Kontakt | Psi Kwadrat

## Booking and account microcopy

| Place | Copy |
| --- | --- |
| Login gate | Zaloguj się, aby zarezerwować termin. Zajmie to chwilę. |
| Booking H1 | Zarezerwuj termin |
| Hour picker hint | Zaznacz jedną godzinę lub kilka godzin pod rząd. |
| Summary | Wybrany termin: {dzień}, {HH:00} - {HH:00} |
| Confirm button | Potwierdź rezerwację |
| Success | Rezerwacja potwierdzona. Do zobaczenia na placu. |
| Slot taken | Ta godzina została właśnie zajęta. Wybierz inną. |
| Empty bookings | Nie masz jeszcze rezerwacji. Zarezerwuj pierwszy termin. |

Replace the current login-page text ("Aplikacja React komunikuje się wyłącznie z Express...") - it exposes implementation detail. Use: "Zaloguj się, aby zarezerwować termin i zarządzać rezerwacjami."
