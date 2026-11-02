---
version: 1.0
updated: 19.10.2026
---

# Booking API

Express + Firebase Admin (`apps/psi-kwadrat-booking-api`). The web app never talks to Firestore directly; everything goes through `/api` (proxied by Vite to `localhost:4000`).

## Endpoints

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| GET | `/api/availability` | public | Booked hours for the next 30 days: `{ from, to, taken: { "YYYY-MM-DD": [10, 11] } }`. No personal data. |
| GET | `/api/bookings` | Bearer | The signed-in user's bookings, oldest first. |
| POST | `/api/bookings` | Bearer | Body `{ date, startHour, endHour }` (`endHour` inclusive). `201` with the booking, `400` for invalid input, `409` if an hour is taken. |
| DELETE | `/api/bookings/:id` | Bearer | Cancels the user's own booking if it has not started; frees the hours. |
| GET | `/api/me` | Bearer | Account and profile (name, phone). Used by "Moje dane". |

## Rules (`src/bookingRules.ts`)

- Hours 06:00-24:00, full hours only, one date per booking, up to 30 days ahead (today = day 1).
- The current hour counts as started; past hours cannot be booked or cancelled.
- All dates and hours are in `Europe/Warsaw`.
- Price is calculated on the server: hours x 60 zł (`PRICE_PER_HOUR`, mirrored in `domains/site/config.ts`).

## Firestore

- `bookings/{id}`: `uid, date, startHour, endHour, hours, priceTotal, status ("confirmed" | "cancelled"), createdAt, cancelledAt`.
- `slots/{date}_{HH}`: `bookingId, uid, date, hour`. One document per booked hour. A booking is created in a transaction that first checks none of its slot documents exist, so two people can never hold the same hour. Cancelling deletes the slots.
- Queries use a single field only, so no composite index is needed.

## Not done yet

- Payment, e-mail confirmations, entry code.
- Cancellation policy (currently: any time before the booking starts).
- Admin view of all bookings.
