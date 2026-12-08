# Wenaya management audit — verification and frontend corrections

**Date:** 2026-12-08  
**Source:** Original management report dated 2026-11-12, plus the user's attached scope and constraints.  
**Scope:** Frontend/source review and narrowly scoped corrections. No backend, real records, deployment, commit, or push was changed.

## 1. Thirty-finding verification matrix

“Complete” means the scoped frontend issue was corrected and locally checked. “Partial” means the local correction is in place but needs live, source, or stakeholder verification. “API-owned” means the business data was preserved and requires backend/data-owner follow-up.

| ID | Finding | Status | Evidence / remaining work |
|---|---|---|---|
| G-01 | Historical URL migration | Partial | `/search/all/all` and `/en/search/all/all` now return local 308s to `/search/all` and `/en/search/all`; both destinations return 200. The sitemap includes both destination indexes. The complete historical URL/GSC inventory and all redirects/chains still need a production crawl. The currently published production old route still serves its old page. |
| G-02 | CNDP notice and privacy wording | Approval required | Shared FR/EN footer notice and privacy link are present. Owner previously confirmed the cited decisions, but the underlying decisions, data-controller identity, processing purposes and full legal wording were not independently reviewed. Counsel/DPO must confirm before treating this as legally complete. |
| G-03 | Common hours, address, phone and schema | Partial | Clinic hours use the owner-approved Mon–Sat 09:00–19:00 value. Shared business constants are used in clinic/homecare identity; homecare schema was aligned to them. Operations still needs to confirm address, postal code and phone against current official records. Practitioner schedules remain API-owned. |
| G-04 | Unverified numbers, testimonials and claims | Partial | Removed static homepage/corporate hero counts and static clinic testimonial fallbacks. Some corporate partner/client identity claims and other editorial clinical statements still need documentary/owner review. |
| G-05 | CTA clarity and conversion tracking | Partial | Main paths and consent-aware analytics tests exist. This review did not complete browser journeys for every CTA or verify analytics events against the live analytics property. |
| H-01 | Homepage figures, hours, reviews and contradictions | Partial | Replaced unsupported homepage hero metrics with care-process labels; stale 99%, +2,000, 35 and 8:00–20:00 values are no longer the static homepage proof row. Homepage Google rating/count now come from GMB Club; when unavailable, the section does not invent figures. Current public API response was not re-fetched during this correction pass. |
| H-02 | “Comprendre · Agir · Progresser” and journeys | Partial | Existing method/journey sections remain. CTA destination and conversion checks across FR/EN are not exhaustive. |
| H-03 | Authentic testimonials and consent | Partial | Homepage now uses only reviews returned by GMB Club; hardcoded named patient quotations are removed. Review display authorization and provenance remain a marketing/data-owner confirmation. |
| CL-01 | Clinic positioning and coordinated-care copy | Partial | The existing FR/EN clinic positioning remains in source. No redesign was made. All clinical wording still needs owner/clinical validation. |
| CL-02 | Appointment claims vs directory/booking reality | Partial | Booking CTAs remain because frontend booking flows and authoritative slot checks exist. No end-to-end live booking was submitted; audit acceptance still requires a safe test-account journey. |
| CL-03 | “Symptèmes”, truncation and clinical relationships | Partial | No new typo fix was needed in this pass; full FR/EN visual/copy review and clinical approval remain outstanding. |
| PR-01 | Practice categories and API authority | Partial | Known-practice category override was removed so the adapter preserves the backend category. A regression test covers this. The dev API could not be reached directly here, so live category values and filter compatibility remain unverified. |
| PR-02 | HTML entities, generic/overstated copy, Hijama and XSS | Partial | Hijama summary no longer promises pain/inflammation/stress relief; existing entity decoding/tag stripping remains. Other legacy practice copy needs clinical review before being called fully resolved. |
| PR-03 | Nineteen practices, pagination, crawlability and sitemap | Partial | Listing uses backend pagination and sitemap derives visible practice slugs from the API. Full current live count, rendered pages and all sitemap entries could not be checked while the dev API was unavailable. |
| NP-01 | Neuropsychology SEO, audience, process and medical review | Partial | Local FR/EN title metadata and audience/process copy exist. Medical review and live crawl/render verification are still needed. |
| NP-02 | Relevant cross-links | Partial | Cross-link filters are covered by the existing audit-content regression test; a full clinical relevance review remains open. |
| AN-01 | Specialty synchronization | API-owned | Professionals and specialty data are fetched from backend sources. No data was changed; live API comparison was unavailable. |
| AN-02 | Profile counts, duplicates and PII in slugs | API-owned | API profiles and published slugs were preserved. Full live duplicate/PII scan remains a backend/data-owner task. |
| AN-03 | Profile/bookable professional actions | Partial | Profile routes and booking flows exist. Live profile-to-booking availability and completion were not exercised. |
| AM-01 | Amine price disagreement | API-owned | No API pricing was altered. The conflicting price must be reconciled by the API/business owner and rechecked against the authoritative service record. |
| AM-02 | “Réunion pédagogique” at 1 MAD | API-owned | Preserved as instructed. Confirm whether this API price is intentional before production use. |
| AM-03 | Booking availability, patient data, confirmation, notifications and cancellation | Partial | Regression tests cover booking transport/validation behavior, and the frontend delegates availability to backend data. No real patient/production booking, notification delivery, or cancellation was performed. |
| HC-01 | Homecare scope, nursing distinctions, 24/7 and emergencies | Partial | Removed the unsupported 24h/24 claim from homecare metadata and removed unverified “secure” language from public FAQ/metadata/hero copy. Homecare FAQ states it is not emergency replacement; service scope/clinical operations still need approval. |
| HC-02 | Outcome guarantees | Partial | Homecare FAQ expressly avoids guaranteeing clinical results. Other practice and corporate copy still needs clinical/marketing review. |
| HC-03 | Contact paths and minimum lead data | Partial | Shared phone contact is available in the site. This review did not submit homecare or corporate forms; data minimization and operational delivery need a safe test. |
| CO-01 | Corporate metrics, client logos and testimonials | Partial | Removed unsupported numeric hero metrics and corporate outcome/security promises; corporate testimonial carousel already uses process guidance rather than client quotes. Partner/client logo identity and permission evidence remain unverified. |
| CO-02 | Unsupported security/legal guarantees | Partial | Removed unsupported encryption/hosting/access claims from FAQ schema and neutralized visible teleconsultation and corporate reporting language. The legal policy/terms body remains unchanged pending legal review; no technical security certification is claimed by this report. |
| CO-03 | Annual offers, scope and frequency | Partial | Removed unverified monthly/quarterly and ROI commitments from static program copy, replacing them with scope/frequency agreed in a proposal. Actual offer/contract terms still require business approval. |
| CO-04 | Corporate structure, conversion, “free audit” and forms | Partial | Corporate CTA/section structure remains; no “free audit” copy was found in the scanned FR/EN strings. External calendar behavior and form delivery were not tested end-to-end. |
| CO-05 | Shared footer and official social accounts | Partial | Shared footer and business constants exist. All social handles/ownership and current contact identity still need owner confirmation. |

## 2. Frontend corrections made

- Replaced static homepage and corporate hero metrics with non-numeric process descriptions while preserving their layouts.
- Removed hardcoded patient testimonial fallback quotes. Google review cards and summary figures now depend on GMB Club data; unavailable data no longer becomes a fabricated `4.7 / 148` fallback.
- Corrected the review section's clinic-hours copy to the approved Monday–Saturday, 09:00–19:00 schedule.
- Updated FR/EN corporate content to remove unsupported anonymization, security, quarterly-reporting and ROI promises, and made program scope/frequency conditional on the agreed proposal.
- Replaced unsupported data-security claims in FR/EN FAQ structured data and visible teleconsultation answers with privacy-policy/contact guidance.
- Removed “24h/24” and “secure” claims from homecare metadata and relevant presentation copy; aligned homecare structured-data address/phone with shared constants.
- Changed known-practice normalization to preserve the API's category field instead of replacing it with local taxonomy; added a regression test.
- Corrected `/search/all/all` and its English equivalent to permanent local redirects to their legacy directory equivalents (`/search/all`, `/en/search/all`). The local destinations both return 200.
- Added tests to ensure missing/failed GMB summary data does not display fabricated stats.

## 3. API/backend findings preserved

- The current app is configured for the dev API. The raw dev API could not be reached from this environment, so current raw practice categories, professional counts, prices, availability and records were not independently validated.
- Amine's conflicting prices and the 1 MAD “Réunion pédagogique” value were left exactly as supplied by the backend.
- Group-session freshness, polling, empty-feed normalization, booking authority and related files were not modified in this audit pass. The existing 196 regression tests for the project/group-session behavior still pass.
- No backend contract, API records, production data, real booking or customer record was changed.

## 4. Decisions and evidence still needed

1. Legal/DPO review of CNDP decisions D 342/2020 and D 343/2020, controller identity, purposes, recipients and exact notice text. Owner confirmation was recorded, but the primary legal documents were not examined here.
2. Operations confirmation of clinic phone, street address and postal code; confirm business hours remain Monday–Saturday, 09:00–19:00.
3. Marketing/management evidence for corporate client logos, partner relationships, testimonials and named expert credentials.
4. API/business-owner resolution of the Amine price conflict, the 1 MAD service price, live specialty categories and current profile data.
5. Clinical review of remaining practice/homecare claims and any medical relationships or outcome language.
6. Production owner confirmation of the published domain, `NEXT_PUBLIC_SITE_URL`, production API configuration, analytics property, and sitemap/redirect inventory.

## 5. Production readiness and R01–R10

### Verification performed

- Full regression suite: **200 passed, 0 failed** (the existing 196 remain passing; four new assertions cover the changes in this pass).
- `npx tsc --noEmit`: passed.
- Targeted ESLint over audit-touched source and test files: passed.
- Local route checks: `/search/all/all` → **308** `/search/all` → **200**; English equivalent → **308** `/en/search/all` → **200**.
- Local development `robots.txt` returns `Disallow: /`, as expected for this dev-API environment. Local sitemap begins with `https://www.wenaya.com` because the local `NEXT_PUBLIC_SITE_URL` is unset and code defaults to `www`.
- Public production `robots.txt` allows `/` and declares bare-domain FR, EN and AR sitemaps. The live sitemap could not be retrieved in the available web environment. Production environment values and the full legacy route set therefore remain unverified.
- Local root-page request timed out while the dev server was waiting on content; port 3001 is still serving redirects. A production build was **not run** because it shares `.next` with the active dev server, and building could interrupt the user's running test site. No build result is claimed.
- Direct live dev API verification and real production API verification: **not performed**. No live session, appointment, price, or patient record was created or modified.

### R01–R10 acceptance

| Requirement | Status | Summary |
|---|---|---|
| R01 historical URL redirects | Partial | Corrected and locally verified the two directory redirects; complete historic URL inventory and production crawl remain. |
| R02 CNDP/privacy notice | Approval required | Notice is present in FR/EN; legal documents and processing details need DPO/counsel validation. |
| R03 claims, statistics and testimonials | Partial | Static homepage/corporate figures and homepage quote fallbacks removed; remaining clinical and logo claims need evidence/review. |
| R04 prices | API-owned | No business prices changed; API-owner reconciliation needed for known conflicts. |
| R05 booking/notifications/cancellation | Partial | Tests pass; no live end-to-end booking, notification, or cancellation was performed. |
| R06 shared contact/hours | Partial | Shared values used and clinic hours approved; operations must verify address/phone/postal code. |
| R07 links, PDFs and forms | Partial | Sitemap/source links inspected; form submissions/delivery and every PDF route were not end-to-end tested. |
| R08 crawlability/indexing | Partial | Production robots allows crawling; sitemap retrieval, production canonicals and full crawl remain. Local dev is intentionally noindex. |
| R09 corporate claims/conversion | Partial | Static numeric/guarantee claims softened; partner evidence, proposal content and form/calendar behavior need owners. |
| R10 cookies/forms/privacy | Partial | Consent-aware analytics regression tests pass; DPO/legal validation and safe form-delivery tests remain. |

### Readiness assessment

**Not production-ready for audit sign-off yet.** The verified frontend corrections and tests are complete, but legal/operations evidence, API-owner decisions, a full production URL crawl, live flow checks and a production build remain. The local redirect correction is not deployed. No commit, push, or deployment was made.
