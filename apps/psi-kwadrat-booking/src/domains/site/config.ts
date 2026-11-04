// Single source of business facts. Replace every PLACEHOLDER value with real data.
export const PLACEHOLDER = "[DO UZUPEŁNIENIA]";

export const PRICE_PER_HOUR = 60; // zł, keep in sync with the API (bookingRules.ts)

export const BUSINESS = {
  name: "Psi Kwadrat",
  legalName: PLACEHOLDER, // full name of the business as registered (CEIDG/KRS)
  nip: PLACEHOLDER,
  pricePerHour: String(PRICE_PER_HOUR),
  areaM2: 35,
  phone: PLACEHOLDER,
  email: PLACEHOLDER,
  address: "Organizacji „Wolność i Niezawisłość” 39, 91-836 Łódź",
  directions: PLACEHOLDER,
  spaceDescription:
    "Salka treningowa o powierzchni 35 m². Przez cały czas wynajmu jest tylko do Waszej dyspozycji.",
  equipment: [
    "sprzęt do noseworku",
    "wyposażenie do fitnessu",
    "akcesoria do obediencji",
    "bieżnia mechaniczna",
    "duże lustra",
    "toaleta dla klientów",
    "kącik z napojami",
  ],
  includedInPrice:
    "Sprzęt do noseworku, fitnessu i obediencji, bieżnia mechaniczna, lustra, kącik z napojami.",
  paymentInfo: PLACEHOLDER,
  cancellationPolicy: PLACEHOLDER,
  maxDogs: PLACEHOLDER,
  openingHours: "codziennie 06:00–23:00",
  bookingWindowDays: 30,
} as const;

export const ROUTES = {
  home: "/",
  pricing: "/cennik",
  about: "/o-nas",
  events: "/kalendarium",
  contact: "/kontakt",
  privacy: "/polityka-prywatnosci",
  terms: "/regulamin",
  cookies: "/cookies",
  book: "/zarezerwuj-termin",
  bookings: "/rezerwacje",
  account: "/dane",
  admin: "/admin",
} as const;

export function isPlaceholder(value: string): boolean {
  return value === PLACEHOLDER;
}
