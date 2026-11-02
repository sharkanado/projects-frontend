---
version: 1.1
updated: 02.11.2026
---

# MVP Definition: Psi Kwadrat

Language of the product: **Polish** (all UI and copy). Documentation: English.
Placeholders in the form `[DO UZUPEŁNIENIA]` mark business facts the owner has not provided yet. Do not invent them.

## 1. Problem Statement

Dog owners have few places to train their dog without distractions. Public parks are crowded, off-leash dogs interrupt sessions, and trainers' fields are rarely available for private use.

## 2. Target Audience & Early Adopters

**Primary users:** dog owners who train on their own or with a trainer and want a private, fenced space for a set time.

**Early adopters:** owners of reactive or puppy dogs, owners preparing for exams and sports (agility, obedience), and freelance trainers who need a place for one-on-one sessions.

## 3. Value Proposition

A private training space you rent by the hour. You pick a day, pick your hours, and the space is yours alone. No other dogs, no crowds.

The site answers the questions a new visitor has, in this order: what is it, how much does it cost, where is it, how do I book. Booking is one click from every page.

## 4. Core Features (MVP)

### Public pages (no login)

- **Home (`/`)** - hero with one primary CTA "Zarezerwuj termin", benefits, how booking works (3 steps), pricing teaser, final CTA
- **Cennik (`/cennik`)** - price per hour, multi-hour rules, cancellation terms
- **O nas (`/o-nas`)** - who runs the space, what the space offers, house rules
- **Kontakt (`/kontakt`)** - phone, email, address, map, opening hours

### Kalendarium (public)

- **Kalendarium (`/kalendarium`)** - upcoming events (seminars, workshops) sorted by date with a link to the Facebook event; maintained by the owner in the admin panel

### Booking (login required)

- **Zarezerwuj termin (`/zarezerwuj-termin`)** - existing UI: day strip, hour range picker, calendar modal
  - Slots are **full hours only**; a booking can span several consecutive hours
  - Bookable window: next 30 days, 06:00-23:00 (see `dateUtils.ts`, `HourRangePicker.tsx`)
  - Unauthenticated visitors are redirected to login and return to the booking page afterwards
- **Moje rezerwacje (`/rezerwacje`)** and **Moje dane (`/dane`)** - existing account pages

### Admin panel (owner only, login + admin permission)

- **Panel (`/admin`)** - see [ADMIN_PANEL.md](./ADMIN_PANEL.md)
  - **Rezerwacje:** every customer's reservations with name, phone and e-mail; search; cancel a reservation
  - **Blokady terminów:** block hours, a whole day or several days in a row (holidays, maintenance); unblock
  - Blocked hours disappear from the customers' calendar; a block can never override an existing booking

### Authentication

- Firebase Auth (email/password), profile with first name, last name, phone (existing `/api/users/register`)

### Out of scope for MVP

- **Online payments** (planned later; payment is arranged offline for now - see [DOMAINS.md](./DOMAINS.md))
- Subscriptions, vouchers, multiple spaces, reviews
- Admin extras: bookings created on behalf of a customer, customer notifications (e-mail/SMS), statistics, multiple admin roles

## 5. "Measure" - Key Metrics

- Visitors who reach the booking page from a public page (conversion)
- Bookings per week and share of multi-hour bookings
- Occupancy of the 06:00-23:00 grid (hours booked / hours available; blocked hours count as unavailable, not as booked)
- Contact page views vs. phone/email clicks

## 6. "Learn" - Feedback Plan

- Ask each customer after the first session (message or short form)
- Track which questions arrive via phone/email; the answer goes into the site (Cennik / O nas)

## 7. Assumptions

- Owners will book online without speaking to anyone first, if pricing and rules are clear
- Hourly slots are the right unit (not half-hours, not day passes)
- Offline payment is acceptable for the first period
- Login before booking does not cost too many conversions (re-evaluate with guest booking)

## 8. Open Business Inputs

| Item                                  | Value               |
| ------------------------------------- | ------------------- |
| Price per hour                        | [DO UZUPEŁNIENIA]   |
| Multi-hour discount (if any)          | [DO UZUPEŁNIENIA]   |
| Address and map location              | [DO UZUPEŁNIENIA]   |
| Phone / email                         | [DO UZUPEŁNIENIA]   |
| Space size, fencing, surface, extras  | [DO UZUPEŁNIENIA]   |
| Max dogs / people per booking         | [DO UZUPEŁNIENIA]   |
| House rules (Regulamin)               | [DO UZUPEŁNIENIA]   |
| Cancellation policy                   | [DO UZUPEŁNIENIA]   |
| How payment is handled before launch  | [DO UZUPEŁNIENIA]   |
