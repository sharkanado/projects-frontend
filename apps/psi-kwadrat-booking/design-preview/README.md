# Psi Kwadrat homepage design concept

Open `index.html` in a browser to view the responsive standalone homepage mockup. The linked page concepts are in `pages/`:

- `pricing.html` — price and FAQ
- `about.html` — space, equipment, and house rules
- `contact.html` — address, opening hours, and map treatment
- `booking.html` — availability picker and live price summary
- `bookings.html` — upcoming and past reservations
- `account.html` — profile summary and upcoming reservations
- `login.html` — sign-in and account-creation gate used for private routes

The mockups use the project's real photography and logo from `public/images/` and do not change the application implementation. Profile, booking, and contact details shown as examples or `[DO UZUPEŁNIENIA]` are illustrative placeholders.

## Design direction

- Warm, editorial feel with a muted tomato red as the primary action colour; the wordmark's indigo, teal, orange, and sun yellow appear as supporting details.
- A quieter, rectangular hero photograph, restrained typography, and minimal pricing metadata keep the page contemporary while preserving its friendly tone.
- The activity cards and soft logo-derived colour accents carry the personality; the hero no longer uses the text ticker, area badge, or decorative price icons.
- Hero messaging leads with the private, distraction-light experience. The page then introduces the 35 m² salka, training activities, booking, price, opening hours, and Łódź address.
- Copy follows `documentation/BRAND_GUIDELINES.md` and current facts in `src/domains/site/config.ts`. It avoids invented testimonials or claims.
- Layout adapts for mobile, tablet, and desktop. External Google Fonts load when internet access is available; system sans-serif fallbacks remain in place.

## Source review

Reviewed `documentation/BRAND_GUIDELINES.md`, `SITE_COPY.md`, `DESIGN_PLAN.md`, `MVP.md`, `STACK.md`, the current `HomePage.tsx`, shared site UI, business config, and the contents of `public/images/`.

The existing `SITE_COPY.md` contains older contradictory wording in its original copy blocks. The later brand-guideline update and live site/config were treated as authoritative for this concept: indoor **salka**, 35 m², 60 zł per full hour, bookings through this site, and the Łódź address.
