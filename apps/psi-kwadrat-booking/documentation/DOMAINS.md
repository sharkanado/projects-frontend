---
version: 1.0
updated: 05.10.2026
---

# Application Domains

Frontend domains live in `src/domains/<name>`; each exports through `index.ts`.

## 1. Site (new)

**Responsibility:** public, static marketing content.
**Key concepts:** Home, Cennik, O nas, Kontakt; shared CTA to booking; business constants (price, address, hours) in one config file so copy and booking stay consistent.
**Out of scope:** anything requiring identity.

## 2. Authentication (`auth`)

**Responsibility:** Firebase login/registration, session, route guard.
**Key concepts:** `AuthProvider`, `AuthForm`, redirect-back to the page that required login.
**Out of scope:** profile data.

## 3. Account (`account`)

**Responsibility:** profile (first name, last name, phone) via `/api/me` and `/api/users/register`.

## 4. Booking (`booking`)

**Responsibility:** choosing a slot.
**Key concepts:** full-hour slots, consecutive range, 30-day window, day strip + calendar, availability (booked hours disabled - to build).
**Rules:** a range is `{startHour, endHour}` inclusive; displayed as `HH:00 - (endHour+1):00`.

## 5. Bookings (`bookings`)

**Responsibility:** the user's reservations list; cancel according to the policy on Cennik.

## 6. Payments (future)

Not in MVP. Booking should carry a `paymentStatus` field from day one (`unpaid` | `paid`) so payments can be added without migration.

## Data model (Firestore, proposed)

- `users/{uid}`: firstName, lastName, phone
- `bookings/{id}`: uid, date (YYYY-MM-DD), startHour, endHour, status (`confirmed` | `cancelled`), paymentStatus, createdAt
  - Overlap check happens **server-side in a transaction**, never only in the UI.
