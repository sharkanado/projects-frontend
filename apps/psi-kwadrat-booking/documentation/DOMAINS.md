---
version: 1.1
updated: 02.11.2026
---

# Application Domains

The project is one **Astro** app (see [STACK.md](./STACK.md), ADR-8). Domain UI lives in `src/domains/<name>` as React components and each domain exports through `index.ts`; Astro pages in `src/pages` compose them. Server-side logic lives in `src/server`.

## 1. Site (new)

**Responsibility:** public, static marketing content.
**Key concepts:** Home, Cennik, O nas, Kontakt; shared CTA to booking; business constants (price, address, hours) in one config file so copy and booking stay consistent.
**Out of scope:** anything requiring identity.

## 2. Authentication (`auth`)

**Responsibility:** Firebase login/registration, session, route guard.
**Key concepts:** `useAuth` (shared session store), `AuthForm`, redirect-back to the page that required login.
**Out of scope:** profile data.

## 3. Account (`account`)

**Responsibility:** profile (first name, last name, phone) via `/api/me` and `/api/users/register`. Signup requires ticking a regulamin checkbox; `register` rejects requests without `termsAccepted: true` and stores `termsAcceptedAt` on the user document.

## 4. Booking (`booking`)

**Responsibility:** choosing a slot.
**Key concepts:** full-hour slots, consecutive range, 30-day window, day strip + calendar, availability (booked hours disabled - to build).
**Rules:** a range is `{startHour, endHour}` inclusive; displayed as `HH:00 - (endHour+1):00`.

## 5. Bookings (`bookings`)

**Responsibility:** the user's reservations list (upcoming / history); cancel any time before the booking starts. A cancellation policy from the owner is still open.

## 6. Admin (`admin`)

**Responsibility:** the owner's panel at `/admin`: see and cancel any reservation, block and unblock hours or whole days.
**Key concepts:** `AdminPage` is a shell with a section menu generated from `ADMIN_SECTIONS` (`sections.tsx`): Rezerwacje, Blokady terminów, Klienci (+ customer page). Hooks `useAdminBookings`, `useBlocks`, `useCustomers`; `ConfirmAction` (inline "are you sure?"). New sections (planned: Karnety) are added as one entry in that list, see [ADMIN_PANEL.md](./ADMIN_PANEL.md). Guarded twice: `RequireAdmin` in the UI (cosmetic) and `requireAdmin` in the API (the real check, Firebase custom claim `admin`).
**Out of scope:** creating bookings for customers, notifications. Details in [ADMIN_PANEL.md](./ADMIN_PANEL.md).

## 7. Events (`events`)

**Responsibility:** the public **Kalendarium** page (`/kalendarium`): upcoming seminars, workshops and other events, each with a date, optional time/place/description and a link (usually a Facebook event). Managed by the owner in the admin panel (section "Kalendarium", see [ADMIN_PANEL.md](./ADMIN_PANEL.md)).
**Key concepts:** `EventsPage` (rendered on the server by `src/pages/kalendarium.astro`), `EventCard`, `EventDateBadge`; sorting and month grouping in `format.ts`. The API validates input in `eventRules.ts`.
**Out of scope:** sign-ups, images, repeating events.

## 8. Payments (future)

Not in MVP. Booking should carry a `paymentStatus` field from day one (`unpaid` | `paid`) so payments can be added without migration.

## Data model (Firestore, proposed)

- `users/{uid}`: firstName, lastName, phone
- `bookings/{id}`: uid, date (YYYY-MM-DD), startHour, endHour, hours, priceTotal, status (`confirmed` | `cancelled`), createdAt, cancelledAt, cancelledBy (`customer` | `admin`); `paymentStatus` is still to be added
  - Overlap check happens **server-side in a transaction**, never only in the UI.
- `slots/{date}_{HH}`: one document per unavailable hour. Created by a booking (`bookingId`, `uid`) or by a block (`type: "block"`, `blockId`). Existence of the document is what makes an hour unavailable, so bookings and blocks can never overlap.
- `events/{id}`: title, date (YYYY-MM-DD), time (HH:MM, optional), location, description, url (https only), createdBy, createdAt, updatedAt. Read publicly through `/api/events`; written only through `/api/admin/events`.
- `blocks/{id}`: date, startHour, endHour, reason (private to the admin), createdBy, createdAt. Whole day = hours 6..23.
