# Psi Kwadrat - booking website

Website and booking system for the Psi Kwadrat dog-training salka in Łódź.
**Built with Astro** (frontend and API in one app), React islands for the interactive parts, Tailwind CSS 4, Firebase Auth + Firestore.

## Run it

```sh
cp .env.example .env     # fill in the Firebase values
pnpm install
pnpm --filter psi-kwadrat-booking dev        # http://localhost:3002
pnpm --filter psi-kwadrat-booking build      # production build
node dist/server/entry.mjs                   # start the built app (needs Node 22.23+)
```

Make someone an admin: `pnpm --filter psi-kwadrat-booking set-admin <email>`.

## Where things are

| Path | What |
| --- | --- |
| `src/pages` | Astro pages and the API (`src/pages/api`) |
| `src/layouts` | Page layout (header, footer, view transitions) |
| `src/domains` | React UI per feature (site, booking, bookings, account, admin, events, auth) |
| `src/server` | Server-only code: Firestore, booking rules, auth checks |
| `src/shared` | Shared UI, layout pieces, API client, Firebase client |
| `documentation` | Product and technical docs, start with [STACK.md](documentation/STACK.md) |

## Documentation

[STACK.md](documentation/STACK.md) (technology, configuration, deployment) · [ADR.md](documentation/ADR.md) (decisions, ADR-8 is the move to Astro) · [DOMAINS.md](documentation/DOMAINS.md) · [BOOKING_API.md](documentation/BOOKING_API.md) · [ADMIN_PANEL.md](documentation/ADMIN_PANEL.md) · [MVP.md](documentation/MVP.md) · [BRAND_GUIDELINES.md](documentation/BRAND_GUIDELINES.md) · [LEGAL.md](documentation/LEGAL.md) (RODO, cookies, payments)
