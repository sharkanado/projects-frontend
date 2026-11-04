---
version: 1.0
updated: 04.11.2026
---

# Legal and compliance (Poland) - Psi Kwadrat

> **Not legal advice.** This is a research summary of what a Poland-based business needs to run this booking site officially. Statute references marked _(verify)_ come from memory or secondary sources (mostly blogs) and must be confirmed by a lawyer or a RODO service before launch. Final texts (privacy policy, regulamin) should be reviewed by a professional.

Status legend: 🟡 draft written, needs owner data and lawyer review · ✅ done · ⬜ to do · ❓ needs a decision or an answer from the owner.

## 1. Race condition: two people booking the same slot

✅ **Handled.** `src/server/bookings.ts` (`createBooking`): every booked hour is its own document `slots/{date}_{HH}`. A booking is created in one Firestore transaction that reads all slot documents and aborts with `SlotTakenError` (HTTP 409) if any exists. Of two simultaneous requests, exactly one commits. The UI shows "slot taken" and reloads availability. Cancelling frees the slots in a transaction as well.

Not yet done: a dedicated parallel stress test (sequential duplicates were verified).

⬜ **Changes with online payment.** A customer can spend minutes in checkout while someone else takes the slot. Design to use:

1. Create a `pending` booking with its slot documents and an expiry (10-15 min). Pending hours show as taken to everyone else.
2. Redirect the customer to the payment page.
3. The payment webhook turns the booking `confirmed`.
4. Expired `pending` holds are released (on read, or by a scheduled job). Without this, abandoned checkouts block slots forever.
5. A payment that arrives after the hold expired and the slot was taken needs a refund path.

## 2. Payments with Easytools

- Easytools is built for digital products (ebooks, courses, consultations, services, subscriptions). No documented calendar or slot-booking flow was found.
- Webhooks exist: URL set globally in store settings (API i Webhooki) or per checkout (Automations → Webhook). Each request carries `X-Webhook-Signature`, a SHA-256 signature computed with a key generated in store settings; mismatches must be rejected (401). Docs: <https://easy.tools/pl/docs/podpisywanie-webhookow>, <https://www.easy.tools/docs/how-to-use-webhooks>.
- Native Fakturownia integration passes purchases on for invoicing: <https://fakturownia.pl/apps/easytools_partner>.
- ❓ **Open question for Easytools support:** can a one-time payment for "N hours on date X = N × 60 zł" be created and tied to our booking ID (product with quantity, or a checkout link with metadata)? Without a way to carry the booking ID, matching payments to bookings is fragile. Fallback: Przelewy24, PayU, Tpay or Stripe (all have payment-creation APIs and BLIK).
- Card data never touches our server in either case. The webhook handler must verify the signature and be idempotent (webhooks are retried).

## 3. Documents required on the site

| Item | Status | Notes |
| --- | --- | --- |
| **Polityka prywatności** (RODO art. 13) | 🟡 draft at `/polityka-prywatnosci` | Controller identity and contact; purposes and legal bases (contract for account and booking, legal obligation for accounting, legitimate interest for claims); recipients (Google/Firebase, payment provider, accountant, hosting); transfers outside the EEA (Google: standard contractual clauses or Data Privacy Framework); retention periods; user rights; right to complain to the UODO. |
| **Regulamin** (e-services terms) | 🟡 draft at `/regulamin` | Booking rules, cancellation policy, payment, complaints, rules for using the salka (dog care, cleaning, vaccinations, insurance). |
| **Consumer-law information** | ⬜ | Total price including VAT, company data (name, NIP, address), a button that clearly states the obligation to pay. Rental on a fixed date is probably exempt from the 14-day withdrawal right (leisure service with a specified date, art. 38 pt 12 of the consumer-rights act _(verify)_). The cancellation policy must say this plainly. |
| **Company data** in footer and Kontakt | ❓ | Owner must supply it. |
| **Fill every `[DO UZUPEŁNIENIA]`** | ❓ | Cancellation rules, vaccination and insurance, address, contact. |
| **Terms checkbox at signup** | ✅ | Required checkbox in `AuthForm` (links to regulamin and privacy policy open in a new tab so the form is kept). `/api/users/register` rejects without `termsAccepted: true` and stores `termsAcceptedAt`. |

## 4. Cookies and similar storage

- Consent must meet RODO standards (CJEU, 1 Oct 2019: pre-ticked boxes are invalid). Strictly necessary storage needs no consent. Fines come from the UKE (up to 3% of revenue) and the UODO acts on the RODO side.
- The old Prawo telekomunikacyjne art. 173 was replaced by the Prawo komunikacji elektronicznej (in force 10.11.2024); the cookie rule is believed to be art. 399 _(verify)_.
- **Our current storage:** only Firebase Auth (browser storage that keeps the user signed in) = strictly necessary. **No consent banner is required while we add no analytics, marketing pixels or third-party embeds.** Describe the storage in the privacy policy.
- ✅ Cookie information page `/cookies` and a notice banner (`src/app/CookieNotice.tsx`, remembered 12 months in localStorage) are live. The banner is informational with one "Rozumiem" button (remembered 12 months), because there is nothing optional to consent to; no category toggles on purpose. Footer links all three legal pages. The cookielawinfo.com principles (prior, explicit, withdrawable consent; strictly necessary exempt but disclosed) only start to apply once optional tools exist; that page is UK/US-oriented, so Polish rules still need the lawyer's check.
- ⬜ If analytics, Meta Pixel, embedded maps or videos are added later: build a consent banner with equally prominent "accept" and "reject", load nothing before consent.
- Firebase Auth sign-in talks to Google endpoints (`identitytoolkit.googleapis.com`, `securetoken.googleapis.com`) from the browser, only on login. Mention Google as a recipient in the privacy policy.

### Google Fonts

✅ **Fixed 04.11.2026.** The site used to load fonts from `fonts.googleapis.com` / `fonts.gstatic.com`, which sends every visitor's IP to Google without consent (a Munich court fined a site for exactly this in 2022). Manrope and DM Sans are now self-hosted through `@fontsource-variable/manrope` and `@fontsource-variable/dm-sans`, imported in `src/styles/global.css`. Verified: no Google Fonts requests in the built pages. Font family names are now `"Manrope Variable"` and `"DM Sans Variable"`.

## 5. Organisational RODO duties (behind the scenes)

| Item | Status | Notes |
| --- | --- | --- |
| Data processing agreements (art. 28) | ⬜ | Google Cloud/Firebase (accepted online in the console) and the payment provider. |
| Firestore in an EU region | ❓ | Not verified. The location cannot be changed after creation. |
| Register of processing activities (art. 30) | ⬜ | A spreadsheet is enough. Small firms rarely qualify for the exemption. |
| Data-breach procedure | ⬜ | Notify the UODO within 72 hours of becoming aware. |
| Retention rules | ⬜ | Accounting documents 5 years; the rest only as long as needed. Bookings tied to invoices are kept or anonymised, not deleted. |
| Handling data-subject requests | ⬜ | Answer within one month. Currently manual. |
| **Delete my account / export my data** | ⬜ | Not in the app yet. Manual handling is allowed, but a self-service flow is tidier. |
| **CCTV in the salka** | 🟡 | Policy section "Monitoring wizyjny" drafted (legitimate interest, art. 6(1)(f); retention to confirm, commonly up to 30 days). **On site:** a sign at every entrance with a camera pictogram, the controller's name and contact, the purpose, and a pointer to the full information (QR code or address of the privacy policy). No cameras in the toilet. Prefer no audio (far more intrusive). Cameras and recordings need access control and the system password changed from default. If anyone is employed, labour-code monitoring rules apply and staff must be told in writing. Confirm: who views recordings, where they are stored (cloud vendor means a processing agreement), whether audio is recorded. |
| Marketing e-mails | n/a | None sent. Would need separate, optional consent. |
| Data Protection Officer | n/a | Not required for this scale. |

## 6. Personal data we store

- `users`: uid, e-mail, name, phone (as entered at signup), created date.
- `bookings` and `slots`: who booked which hours, price, status.
- `events`, `blocks`: no personal data.
- Firebase Auth: e-mail, password hash, sign-in metadata (managed by Google).
- Admin access is a Firebase custom claim; every API endpoint verifies the ID token server-side.

## 7. Accessibility

The European Accessibility Act has applied since 28 June 2025 to consumer e-commerce services. Micro-enterprises providing services are believed to be exempt _(verify)_. The site should be kept usable anyway (labels, contrast, keyboard).

## 8. Suggested order of work

1. ✅ Self-host fonts.
2. 🟡 Privacy policy, regulamin and cookie pages drafted (`src/domains/legal`, placeholders highlighted via `Todo`; fill `BUSINESS.legalName` and `BUSINESS.nip` in `site/config.ts`). Remaining: owner data, lawyer review, remove the draft notice in `LegalDocument.tsx`, signup checkbox is done.
3. ⬜ Terms checkbox at signup and a "delete my account" flow.
4. ❓ Get the Easytools answer, then build `pending` holds plus the payment webhook.
5. ⬜ Organisational items from section 5.

## Sources

- Easytools webhook signing: <https://easy.tools/pl/docs/podpisywanie-webhookow>
- Easytools webhooks: <https://www.easy.tools/docs/how-to-use-webhooks>
- Easytools + Fakturownia: <https://fakturownia.pl/apps/easytools_partner>
- Cookies and RODO: <https://poradnikprzedsiebiorcy.pl/-czy-zgoda-na-cookies-jest-wymagana-przez-rodo>
- Cookie fines: <https://poradnikprzedsiebiorcy.pl/-kary-za-ciasteczka-cookies-w-zwiazku-z-rodo-i-nie-tylko>
- Prawo komunikacji elektronicznej (10.11.2024): <https://grantthornton.pl/?p=46131>
