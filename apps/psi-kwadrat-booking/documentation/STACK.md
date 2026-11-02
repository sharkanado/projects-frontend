---
version: 1.1
updated: 02.11.2026
---

# Technology Stack

Reflects what is already in `projects-frontend` (Turborepo + pnpm).

## Frontend (`apps/psi-kwadrat-booking`)

- **React 19 + Vite 7** - SPA, dev server on port 3002
- **React Router 7** - routes: public pages plus `/zarezerwuj-termin`, `/rezerwacje`, `/dane`, `/kalendarium` (public) and `/admin` (admins only)
- **Tailwind CSS 4** (`@tailwindcss/vite`, shared `@repo/tailwind-config`)
- **Firebase Auth (client SDK)** - login only; all data goes through the API
- **TypeScript 5.9**, ESLint with `--max-warnings 0`

## Backend (`apps/psi-kwadrat-booking-api`)

- **Express 4** - verifies Firebase ID tokens (`requireAuth`); `requireAdmin` additionally requires the custom claim `admin`. Routes: `/api/health`, `/api/me`, `/api/users/register`, `/api/availability`, `/api/bookings`, `/api/admin/*` (see [BOOKING_API.md](./BOOKING_API.md))
- **Firebase Admin + Firestore** - collections `users`, `bookings`, `slots`, `blocks`, `events`. Admin rights are Firebase custom claims, granted with `pnpm --filter psi-kwadrat-booking-api set-admin <email>`
- CORS restricted to the frontend origin

## Tooling

- **pnpm** workspaces, **Turborepo** (`pnpm run dev | build | lint | check-types`)

## Decisions for the MVP

- **No SSR/SEO framework yet.** Public pages are a Vite SPA. If organic search matters, revisit (pre-rendering or Astro for public pages) - see [ADR.md](./ADR.md).
- **No payments provider.** Add one later behind an API route; frontend never touches payment secrets.
- **Polish only.** Strings stay in components/constants; no i18n library until a second language is needed. Dates via `Intl.DateTimeFormat("pl-PL")`.
