---
version: 1.0
updated: 19.10.2026
---

# Booking API

Astro endpoints (`src/pages/api/**`) + Firebase Admin, part of the same app as the website (same origin, port 3002 in development). Browser code never talks to Firestore directly; everything goes through `/api`. The server pages (`/kalendarium`) call the same `src/server` functions directly.

## Endpoints

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| GET | `/api/availability` | public | Booked hours for the next 30 days: `{ from, to, taken: { "YYYY-MM-DD": [10, 11] } }`. No personal data. |
| GET | `/api/bookings` | Bearer | The signed-in user's bookings, oldest first. |
| POST | `/api/bookings` | Bearer | Body `{ date, startHour, endHour }` (`endHour` inclusive). `201` with the booking, `400` for invalid input, `409` if an hour is taken. |
| DELETE | `/api/bookings/:id` | Bearer | Cancels the user's own booking if it has not started; frees the hours. |
| GET | `/api/events` | public | Upcoming Kalendarium events (date today or later), soonest first. No personal data. |
| GET | `/api/me` | Bearer | Account and profile (name, phone). Used by "Moje dane". |

## Admin endpoints (`/api/admin/*`)

Require a valid token **and** the Firebase custom claim `admin: true` (checked in `middleware/requireAdmin.ts`, so the web app cannot bypass it). Anything else: `401` without a token, `403` without the claim.

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/admin/bookings?from=&to=` | All customers' bookings in a date range (default today..+60 days), with customer name, phone and e-mail from `users/{uid}`. |
| DELETE | `/api/admin/bookings/:id` | Cancel any customer's booking that has not finished. Marked `cancelledBy: "admin"`. The customer gets no notification (no e-mail system yet). |
| GET | `/api/admin/customers` | Every registered customer with booking counts (`stats`: total, upcoming, cancelled, last booking date). |
| GET | `/api/admin/customers/:uid` | One customer plus all of their bookings (any status). `404` if unknown. |
| GET | `/api/admin/events?scope=all` | Kalendarium events; upcoming only unless `scope=all` (then past ones too). |
| POST | `/api/admin/events` | Add an event: `{ title, date, time?, location?, description?, url? }`. `400` with a Polish message when invalid (the link must be `https://`). |
| PUT | `/api/admin/events/:id` | Replace an event's fields. `404` if unknown. |
| DELETE | `/api/admin/events/:id` | Delete an event. |
| GET | `/api/admin/blocks` | Upcoming blocks. |
| POST | `/api/admin/blocks` | Body `{ date, startHour, endHour, reason }`. Whole day = 6..23. **Any future date is allowed**, with no 30-day booking-window limit (`validateBlock`; bookings use `validateBooking`). `409` with `conflicts` (the bookings in the way) if the period overlaps a booking, `409` if it overlaps another block. |
| DELETE | `/api/admin/blocks/:id` | Unblock, freeing exactly that block's hours. |

A block takes the same `slots/{date}_{HH}` documents as a booking (with `type: "block"` and `blockId`), created in one transaction. That is why customers cannot book blocked hours and a block can never overwrite a booking. Blocks live in the `blocks/{id}` collection: `date, startHour, endHour, reason, createdBy, createdAt`.

### Making someone an admin

The person must first create an account on the site. Then, from the repo root (needs `apps/psi-kwadrat-booking/.env`):

```
pnpm --filter psi-kwadrat-booking set-admin owner@example.com
pnpm --filter psi-kwadrat-booking set-admin owner@example.com --remove
```

They have to sign out and in again (or press "Sprawdź uprawnienia ponownie" on `/admin`) for the permission to appear. The admin panel is then at `/admin` ("Panel" in the menu).

## Rules (`src/server/bookingRules.ts`)

- Hours 06:00-24:00, full hours only, one date per booking, up to 30 days ahead (today = day 1). **Admin blocks are exempt from the 30-day limit** (any future date).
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
- E-mail/SMS notifications (for example when the salon cancels a booking).
- Creating a booking on behalf of a customer (phone bookings) from the admin panel.
