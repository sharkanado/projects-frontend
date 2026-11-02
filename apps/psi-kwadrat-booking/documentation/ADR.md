---
version: 1.0
updated: 05.10.2026
---

# Architectural Decision Records

## ADR-1: Public site and booking in one SPA

**Status:** Proposed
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
