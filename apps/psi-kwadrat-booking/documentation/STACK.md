---
version: 2.0
updated: 04.11.2026
---

# Technology Stack

Reflects the code in `projects-frontend` (Turborepo + pnpm).

## One application (`apps/psi-kwadrat-booking`)

Frontend and backend are a single **Astro 7** app (see ADR-8). There is no separate API server.

- **Astro 7, `output: "server"`, Node adapter (standalone)** - dev server on port 3002. Pages that never change are pre-rendered to static HTML at build time; pages that need live data and the whole API run on the server.
- **Pages** (`src/pages`): `/`, `/cennik`, `/o-nas`, `/kontakt` (static), `/kalendarium` (rendered on the server per request, reads Firestore directly), `/zarezerwuj-termin`, `/rezerwacje`, `/dane` (logged in) and `/admin/*` (admins only).
- **React 19 islands** - interactive parts only: the header (`client:load`, kept alive between pages with view transitions) and the logged-in pages (`client:only="react"`). Public content is rendered to plain HTML without client-side JavaScript.
- **View transitions (`<ClientRouter />`)** - page changes feel like a SPA (no full reload, header and login state stay).
- **API** (`src/pages/api/**`) - Astro endpoints: `/api/health`, `/api/me`, `/api/users/register`, `/api/availability`, `/api/events`, `/api/bookings`, `/api/admin/*` (see [BOOKING_API.md](./BOOKING_API.md)). Every endpoint verifies the Firebase ID token itself (`authenticate` in `src/server/http.ts`); `authenticateAdmin` additionally requires the custom claim `admin`.
- **Server code** (`src/server`): `firebase.ts` (Admin SDK), `bookings.ts`, `blocks.ts`, `customers.ts`, `events.ts`, plus the pure rules `bookingRules.ts` / `eventRules.ts`. Never imported by browser code.
- **Firebase Admin + Firestore** - collections `users`, `bookings`, `slots`, `blocks`, `events`. Admin rights are Firebase custom claims, granted with `pnpm --filter psi-kwadrat-booking set-admin <email>`.
- **Firebase Auth (client SDK)** - login only; all data goes through the API. The session lives in a small module-level store (`src/domains/auth/useAuth.ts`) shared by all islands.
- **Tailwind CSS 4** (`@tailwindcss/vite`, shared `@repo/tailwind-config`), global styles in `src/styles/global.css`.
- **Fonts** Manrope and DM Sans, self-hosted via `@fontsource-variable/*` (imported in `global.css`), so visitors never contact Google Fonts.
- **TypeScript 5.9**, `astro check` for types, ESLint with `--max-warnings 0`.

## Configuration

Copy `.env.example` to `.env` (git-ignored):

| Variable | Used by | Notes |
| --- | --- | --- |
| `PUBLIC_FIREBASE_*` (6 values) | browser | Firebase web app config (Auth only). `PUBLIC_` variables are baked into the build and are not secret. |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | server only | Service account. Read from `process.env` at runtime, never bundled. In production set them in the host's environment. |

## Running and deploying

- Development: `pnpm --filter psi-kwadrat-booking dev` (or `pnpm dev` at the repo root) - http://localhost:3002, API under `/api` on the same origin (no proxy, no CORS).
- Production: `pnpm --filter psi-kwadrat-booking build`, then start `node dist/server/entry.mjs` (reads `PORT` and `HOST`) with the server variables above in the environment. It needs a host that runs Node 22.23 or newer (a VPS, Render, Railway, Fly.io, ...); a static-only host is not enough because the API and `/kalendarium` run on the server. The `PUBLIC_FIREBASE_*` values must be present when building.

## Tooling

- **pnpm** workspaces, **Turborepo** (`pnpm run dev | build | lint | check-types`)

## Decisions for the MVP

- **Public pages are real HTML.** Astro renders them on the server or at build time, so search engines and slow phones get the content without waiting for JavaScript - see ADR-8 in [ADR.md](./ADR.md).
- **No payments provider.** Add one later behind an API route; frontend never touches payment secrets.
- **Polish only.** Strings stay in components/constants; no i18n library until a second language is needed. Dates via `Intl.DateTimeFormat("pl-PL")`.
