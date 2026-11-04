---
version: 1.0
updated: 06.10.2026
---

# Design Plan: keep the UI, make it better

Current UI: warm paper background (`#f6f1ea`), stone neutrals, white rounded cards, `AppShell` + `TopBar` + `NavDrawer`, `BookingPage` (day strip, `HourRangePicker`, `DateCalendar` modal).

## Principles

- Keep structure and interactions; improve through tokens and polish
- Warm, cosy, friendly (dogs, indoor space, calm) - not corporate SaaS
- Mobile first (owners book from the phone), thumb-sized targets (min 44px)
- Accessible: contrast AA, visible focus, keyboard-operable hour picker

## Step 1 - Design tokens (`src/styles/global.css`)

- Add a brand accent (green, e.g. forest) as the single action colour; keep the paper background and stone text
- Define tokens for colours, radius, shadow, spacing via Tailwind `@theme`
- Add a display font for headings (self-hosted, with Polish diacritics `ąćęłńóśźż`), keep Inter for body

## Step 2 - Shell

- `TopBar`: logo wordmark "Psi Kwadrat", public nav on desktop, drawer on mobile, always-visible **Zarezerwuj termin** button
- Active link state; footer with contact + hours + links

## Step 3 - Public pages (new, `domains/site`)

- Home: hero (headline, subhead, CTA, photo of the space - `[DO UZUPEŁNIENIA]`), benefits grid, 3-step how-it-works, pricing teaser, final CTA band
- Cennik: price cards, FAQ accordion
- O nas / Kontakt: text + photo, rules list, map embed
- Copy from [SITE_COPY.md](./SITE_COPY.md)

## Step 4 - Booking polish

- Clear selected state for hours (accent fill), disabled/booked hours with hatch pattern and tooltip
- Sticky summary bar on mobile: date, hours, price, **Potwierdź rezerwację**
- Show total price once Cennik value exists
- Loading, empty, error states in Polish

## Step 5 - Quality

- Responsive check at 360, 768, 1280 px
- Lighthouse accessibility and performance, per-page `<title>` and meta description
- `pnpm run lint && pnpm run check-types`

## Needed assets

Logo, 3-5 photos of the space, brand colour preference.
