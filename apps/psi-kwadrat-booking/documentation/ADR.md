---
version: 1.3
updated: 04.11.2026
---

# Architectural Decision Records

## ADR-1: Public site and booking in one SPA

**Status:** Superseded by ADR-8 (still one app, no longer a SPA)
**Context:** The app is currently login-first. The business needs public pricing/about/contact pages that lead to booking.
**Decision:** Keep one Vite SPA. Public routes render without auth; only `/zarezerwuj-termin`, `/rezerwacje`, `/dane` are guarded. After login, return to the originally requested route.
**Consequences:** Simple deployment. Weaker SEO than SSR/SSG. Mitigate with per-page `<title>`/meta and pre-rendering of public routes if search traffic matters.

## ADR-2: Server-side authority for availability

**Decision:** The API validates the range (full hours, within 06:00-23:00 and 30 days) and rejects overlaps inside a Firestore transaction. The UI only reflects availability.
**Consequences:** No double bookings even with concurrent users.

## ADR-3: Payments deferred

**Decision:** MVP has no payments; bookings are created as `unpaid`. Payment instructions are shown on the confirmation and on Cennik.
**Consequences:** Data model ready for a payment provider; no migration later.

## ADR-4: Keep current UI, restyle in place

**Decision:** Preserve the existing layout and interaction (day strip, hour picker, calendar modal, nav drawer). Improve visuals through design tokens in `index.css` and component-level polish, not a rewrite. See [DESIGN_PLAN.md](./DESIGN_PLAN.md).

## ADR-5: Admin permission is a Firebase custom claim, enforced by the API

**Status:** Accepted
**Context:** The owner needs a panel to manage bookings and block time. Only she may use it, and the web app is public code.
**Decision:** Admin = Firebase custom claim `admin: true`, set with a one-off script (`set-admin`). The API checks it on every `/api/admin/*` call (`requireAdmin`); the UI only reads it to show or hide the menu item. An e-mail allowlist was rejected: Firebase does not verify e-mail addresses on sign-up, so anyone could register the owner's address first and gain access.
**Consequences:** No role data to store or sync. After granting the claim the person must sign in again. Revoke with `set-admin <email> --remove`. Only one role exists; finer permissions would need more claims.

## ADR-6: Blocked time reuses the booking slot documents

**Status:** Accepted
**Context:** The owner must be able to make hours or whole days unavailable (holidays, maintenance) without a second availability mechanism that could drift from bookings.
**Decision:** A block writes the same `slots/{date}_{HH}` documents a booking does (marked `type: "block"`), in one transaction that first checks none exist. The block itself is stored in `blocks/{id}` for listing and unblocking.
**Consequences:** Customers cannot book blocked hours and a block cannot overwrite a booking, using the existing guarantee. Blocks may be created for any future date (not limited to the 30-day booking window); the slots simply wait until that date becomes bookable. The cost is one document per blocked hour (18 per whole day). Blocking over existing bookings is refused (the admin sees who is affected and cancels them first); there is no automatic "block and cancel", because customers are not notified yet.

## ADR-7: Admin panel is a section shell with URL-addressable pages

**Status:** Accepted
**Context:** The panel started as two tabs. More owner features are planned (first: Karnety, multi-entry passes), so the layout must scale without a rewrite and without becoming a row of tabs that overflows on phones.
**Decision:** `/admin/*` is a shell (menu + content). Sections are declared once in `ADMIN_SECTIONS`; the menu, nested routes and headings are generated from it. Each page has its own URL (`/admin/rezerwacje`, `/admin/klienci/:uid`, ...). A "Klienci" section with a customer page was added because actions that concern one person (such as granting a Karnet) need a place to live.
**Consequences:** Adding a feature is one list entry plus its page and API routes. Pages can be linked and the back button works. Menu items that wrap on small screens are preferred to horizontal scrolling. Business rules for a new feature still need to be decided and documented before it is built.

## ADR-8: One Astro application (frontend and API together)

**Status:** Accepted
**Context:** The site was a Vite SPA plus a separate Express API, two apps to run, configure (CORS, a dev proxy, two `.env` files) and deploy. Public pages were rendered by JavaScript in the browser, which is weak for search and for slow phones, and there was no way to show live data (the Kalendarium) in the page itself.
**Decision:** Merge both into one Astro app with the Node adapter. Public content pages are Astro/React rendered to static HTML. Interactive parts are React islands: the header, and the logged-in pages (`client:only`, since the session is a Firebase browser session). The API is Astro endpoints under `src/pages/api`, and the server logic moved to `src/server` unchanged. The Firebase session is a module-level store instead of a React context, because islands are separate React roots. Page changes use Astro view transitions with the header island persisted, so navigation keeps SPA-like behaviour. Server secrets are read from `process.env` at runtime and never through `import.meta.env`, which would inline them into the build output.
**Consequences:** One process, one `.env`, same origin (no CORS or proxy). `/kalendarium` is server-rendered and always current. It needs a Node host, not a static one. Logged-in pages show "Wczytywanie..." until the browser confirms the session (they were already invisible to search engines). The booking rules, Firestore model and endpoint contracts did not change.
