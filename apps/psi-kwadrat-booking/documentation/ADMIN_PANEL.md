---
version: 1.0
updated: 02.11.2026
---

# Admin panel

For the owner of the salka. Lives at `/admin` ("Panel" in the menu, visible only to admins). The UI is in Polish; labels are quoted below.

The panel is a small **shell with a section menu** (left on wide screens, wrapping buttons on phones, never a sideways scroll). Each section has its own address, so pages can be bookmarked and the back button works:

| Menu item | Address | What it is |
| --- | --- | --- |
| Rezerwacje | `/admin/rezerwacje` | all reservations, search, cancel |
| Blokady terminów | `/admin/blokady` | block / unblock hours and days |
| Klienci | `/admin/klienci`, `/admin/klienci/:uid` | registered customers and one customer's reservations |
| Kalendarium | `/admin/kalendarium` | add, edit and delete the events shown on the public Kalendarium page |

`/admin` opens "Rezerwacje". New sections (the first planned one is **Karnety**) are added to the menu with one entry, see "Adding a section" below.

## Getting access

1. The person creates a normal account on the site first (registration form).
2. From the repo root, with `apps/psi-kwadrat-booking/.env` filled in (the `FIREBASE_*` service-account values):
   ```
   pnpm --filter psi-kwadrat-booking set-admin owner@example.com
   ```
   To take the permission away again, add `--remove`.
3. She signs out and in again, or opens `/admin` and clicks **"Sprawdź uprawnienia ponownie"** on the "Brak dostępu" screen (it refreshes her login token without signing out). A "Panel" item now appears in the menu.

Anyone without the permission who opens `/admin` sees "Brak dostępu", and the API answers `403` to every admin request. Admin rights are a Firebase custom claim checked by the server (see ADR-5 in [ADR.md](./ADR.md)); hiding the menu item is only cosmetic.

## Tab "Rezerwacje"

- Shows every customer's reservations, grouped by day: time, number of hours, price, **customer name, phone and e-mail** (phone and e-mail are tappable), and a status tag (`Potwierdzona`, `Zakończona`, `Anulowana przez klienta`, `Anulowana przez salon`).
- **Okres:** "Nadchodzące (60 dni)" or "Ostatnie 30 dni".
- **Szukaj klienta:** filters by name, phone or e-mail.
- **Pokaż anulowane:** cancelled bookings are hidden by default.
- **Anuluj rezerwację:** asks "Anulować? Klient nie dostanie powiadomienia." and, once confirmed, frees the hours so they can be booked again. Works for any booking that has not finished yet (also one in progress). The customer sees it as "Anulowana przez salon" in "Moje rezerwacje". **The customer is not notified** (no e-mail/SMS yet), so call them if it matters.

## Tab "Blokady terminów"

Make time unavailable: holidays, maintenance, private use.

1. **Dzień** - the date. Optional **Do dnia** blocks every day from the first to the last date.
2. **Cały dzień (06:00-24:00)** is ticked by default. Untick it to choose **Od godziny / Do godziny**.
3. **Powód** - a private note (customers never see it).
4. **Zablokuj termin.**

Rules:
- Blocked hours vanish for customers (shown as "Niedostępna" in the calendar) and cannot be booked.
- **A block never overrides a booking.** If the period contains reservations, the day is skipped and the panel lists them (time, name, phone). Cancel them in "Rezerwacje" (ideally after calling the customer) and block again. With a multi-day range, the other days are still blocked and the report says which were skipped.
- Blocking *today* only covers hours that have not started yet.
- **Blocks have no booking-window limit.** Customers can only book the next 30 days, but she can block any future date (a holiday next summer, closures next year). Those hours stay taken and become unavailable on the day they enter the booking window.
- One submission may cover at most 366 days (a safety net against typing the wrong year); for longer periods make several blocks.
- Days blocked together with the same hours and reason appear as **one row** ("15 lipca – 17 lipca (3 dni)"); **Odblokuj wszystkie dni** removes the whole run.
- **Zablokowane terminy** lists upcoming blocks; **Odblokuj** (with confirmation) frees exactly those hours.

## Section "Klienci"

- **List:** every registered customer (name, phone, e-mail) with the number of upcoming and total reservations and the date of the last one, plus search by name, phone or e-mail. Click a row to open the customer.
- **Customer page** (`/admin/klienci/:uid`): contact details (tappable phone and e-mail), when the account was created, counters (upcoming / all / cancelled) and all of the customer's reservations, split into "Nadchodzące" and "Historia". An upcoming reservation can be cancelled from here, same as in "Rezerwacje".
- This page is where actions that concern **one person** belong, for example granting a Karnet (see below).
- Counts come from reading all users and all bookings. Fine for now; switch to per-customer counters if there are ever thousands of customers.

## Section "Kalendarium"

Manages the events customers see on the public page `/kalendarium` (seminars, workshops, ...). The page needs no login and appears in the main menu and the footer.

- **Add:** the form takes **Nazwa** and **Data** (required), and optionally **Godzina**, **Miejsce**, **Link do wydarzenia na Facebooku** and **Krótki opis** (up to 1000 characters, line breaks are kept). The event is public immediately.
- **Edit / delete:** "Edytuj" loads an event into the form ("Zapisz zmiany" / "Anuluj edycję"); "Usuń" asks for confirmation.
- **Order and visibility:** customers see upcoming events only, soonest first (same day: by time), grouped by month. An event disappears from the public page after its day but stays in the admin list (tick **Pokaż także minione**) until it is deleted, so it can be edited and reused.
- **Link:** only `https://` addresses are accepted (so nothing like `javascript:` can be stored). A Facebook address gets the button text "Wydarzenie na Facebooku", any other https address "Więcej informacji". Links open in a new tab.
- Not included: images/banners, repeating events, registrations or ticketing, multi-day ranges (an event has one date).

## Adding a section (for example Karnety)

The menu, routes, headings and "active" highlighting are all generated from one list, `ADMIN_SECTIONS` in `src/domains/admin/sections.tsx`. To add a feature:

1. **Page(s):** create the component(s) in `src/domains/admin/components/` (list page, plus a detail page if needed).
2. **Menu entry:** add one object to `ADMIN_SECTIONS` (`path`, `label`, `title`, `description`, `render`). `render(rest)` receives the URL segments after the section, so it can show the list page (`rest` empty) or a detail page (for example `/admin/karnety/abc` gives `["abc"]`). Nothing else needs touching: `/admin/[...section].astro` and `AdminPage` build the menu and pages from the list.
3. **API:** add endpoints under `src/pages/api/admin/` (call `authenticateAdmin(request)` first, as the existing ones do), and the logic in its own module in `src/server/` next to `blocks.ts` / `customers.ts`.
4. **Data and rules:** if it changes what customers can do (a Karnet changes how booking and payment work), write the rules down first in [DOMAINS.md](./DOMAINS.md) / an ADR.

Where a Karnet would plug in (not built yet, listed so the layout stays ready for it):
- **"Karnety" section** (`/admin/karnety`): list of active Karnety (holder, hours total / used / left, valid until).
- **Customer page:** a "Nadaj karnet" action and that customer's Karnety next to their reservations (the natural place to find "a specific user").
- **Booking flow:** a customer with a Karnet would pay with hours instead of money. This needs product decisions first (expiry, partial hours, what happens on cancellation, payment).

## How it works (for developers)

- UI: `src/domains/admin` (`AdminPage` shell, `AdminNav`, `sections.tsx`, `AdminBookingsTab`, `AdminBlocksTab`, `CustomersTab`, `CustomerPage`, `AdminEventsTab`, `AdminBookingRow`, hooks, `api.ts`), guard `src/app/RequireAdmin.tsx`, admin flag from the token claims in `useAuth` (`isAdmin`); page: `src/pages/admin/[...section].astro` (unknown sections redirect to the first one).
- API: endpoints in `src/pages/api/admin/**`, `authenticateAdmin` in `src/server/http.ts`, logic in `src/server/blocks.ts`, `customers.ts`, `events.ts` + `eventRules.ts`, `adminCancelBooking` / `listAllBookings` in `bookings.ts`. Endpoint list: [BOOKING_API.md](./BOOKING_API.md).
- Data: blocks use the same `slots` documents as bookings, see [DOMAINS.md](./DOMAINS.md) and ADR-6.
- Customer details come from `users/{uid}`; a booking whose profile is missing shows "(brak danych klienta)".
- Times use the `Europe/Warsaw` time zone on the server.

## Testing

- Backend logic was exercised against Firestore with throwaway users (admin guard 403/pass, block create/overlap/conflict, whole-day block, list, admin cancel, unblock, re-book), then cleaned up.
- Manual check: as a non-admin open `/admin` ("Brak dostępu"); as an admin block a day, confirm customers can no longer pick it, then unblock.

## Not included yet

- Notifications to customers when the salon cancels.
- Creating a booking for a customer (phone bookings).
- Editing a block (delete and recreate instead).
- Karnety (multi-entry passes): the layout is prepared, see "Adding a section".
- A teaser of upcoming events on the home page.
- Statistics/occupancy report, several admin roles.
