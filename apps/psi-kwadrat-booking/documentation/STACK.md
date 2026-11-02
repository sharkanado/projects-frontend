---
version: 1.0
updated: 05.10.2026
---

# Technology Stack

Reflects what is already in `projects-frontend` (Turborepo + pnpm).

## Frontend (`apps/psi-kwadrat-booking`)

- **React 19 + Vite 7** - SPA, dev server on port 3002
- **React Router 7** - routes: public pages plus `/zarezerwuj-termin`, `/rezerwacje`, `/dane`
- **Tailwind CSS 4** (`@tailwindcss/vite`, shared `@repo/tailwind-config`)
- **Firebase Auth (client SDK)** - login only; all data goes through the API
- **TypeScript 5.9**, ESLint with `--max-warnings 0`

## Backend (`apps/psi-kwadrat-booking-api`)

- **Express 4** - verifies Firebase ID tokens (`requireAuth`), exposes `/api/health`, `/api/me`, `/api/users/register`
- **Firebase Admin + Firestore** - users collection; bookings collection to be added
- CORS restricted to the frontend origin

## Tooling

- **pnpm** workspaces, **Turborepo** (`pnpm run dev | build | lint | check-types`)

## Decisions for the MVP

- **No SSR/SEO framework yet.** Public pages are a Vite SPA. If organic search matters, revisit (pre-rendering or Astro for public pages) - see [ADR.md](./ADR.md).
- **No payments provider.** Add one later behind an API route; frontend never touches payment secrets.
- **Polish only.** Strings stay in components/constants; no i18n library until a second language is needed. Dates via `Intl.DateTimeFormat("pl-PL")`.
