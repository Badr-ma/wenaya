# November 15 acceptance audit — frontend delivery

Scope: apply Mamoun’s new acceptance report to the existing corrective branch, preserving the design and all Laravel API content. The owner explicitly instructed that API-provided information remain unchanged and confirmed applicability of CNDP references D 342/2020 and D 343/2020 in this chat. No backend switch, deployment, appointment, form submission, payment, email/SMS or WhatsApp message is authorized by this implementation record.

## New corrections

- Corrected the privacy policy’s heading/body pairing in French and English. Eleven sections now distinguish legal basis, sharing, security, retention, rights, cookies, changes and contact. Removed automatic-consent wording and unsupported technical guarantees from this static policy. Cookie wording reflects the existing optional analytics controls.
- Published the owner-confirmed factual CNDP references in the common notice, used by the main and Corporate footers, privacy policy, contact/quote forms and the existing professional/group booking notices. The references are not presented as a security certification. Applicability is recorded from the owner’s confirmation; original decisions were not independently inspected here.
- Added a clear collection-purpose notice and required request-specific consent to contact and Corporate forms. This consent does not subscribe the visitor to marketing. Existing outgoing API payloads and endpoints remain unchanged.
- Fixed the duplicate `robots` metadata definitions that previously overrode staging noindex. Both root layouts and the explicit About page metadata now use the same indexing policy. A dev API deployment remains noindex even with production canonicals. Non-production canonical hosts, Vercel previews and explicit `WENAYA_INDEXABLE=false` also remain noindex. HTTP `X-Robots-Tag` protects non-indexable deployments; a host rule also protects `dev-website.wenaya.com` when using production API data. `robots.txt` uses the same policy.
- Removed clinic practice and group-session description slicing. The full existing source description is displayed, without rewriting the API text. Removed the remaining static 24/7 availability claim from the clinic Homecare block.
- Prevented legacy CMS proof-section overrides from restoring testimonial instructions or unsupported proof headings on the homepage. Existing process-information cards and layout are retained.
- Both footer variants now use the same official account configuration and icon map, including Facebook/TikTok on Corporate and excluding the old X destination.

## Audit disposition

“Implemented” refers to this local corrective tree, not the currently deployed dev website. The November 15 public inspection found old frontend behavior still served; deployment identity must be checked by the deployment owner.

| References | Frontend status / delivery | Deliberately unchanged or external acceptance |
|---|---|---|
| G-01 / R01 | Historical equivalence rules retained; stale demo booking redirects to nonexistent profiles removed. Expanded local verification covers 20 saved historical URLs, 239 current in-scope sitemap URLs, literal redirects and 18 intentional direct 404 aliases. | Complete GSC/historical inventory and final deployed equivalence remain SEO-owner acceptance; no URLs or redirects invented to cover missing evidence. |
| G-02 / R02 | Confirmed CNDP references now published through the shared notice. | Owner confirmation is the approval source; no claim that the agent independently authenticated original decisions. |
| G-03 / H-01 / R06 | Shared static hours remain Monday–Saturday 09:00–19:00; common identity/social sources retained. | API profile addresses, including 20250, remain unchanged. Business owner resolves any difference from the static 20930 address. |
| G-04 / H-01 / H-03 / CO-01 / R03 | Previous static unsupported figures, testimonials, aggregate schema and unapproved logo treatment retained; stale homepage CMS proof copy cannot restore the editorial instruction. | API ratings/counts remain authoritative and unchanged. No new testimonials/logos added; future publication requires source evidence and permissions. |
| G-05 / H-02 / R05 / R07 | Existing assessment-intent CTA, category preselection, message prefill and request/confirmation distinction retained. Collection notice and request consent added. | Real receipt, therapist confirmation, notification and cancellation acceptance require a controlled tenant and sinks. No real request submitted. |
| CL-01 / CL-02 | Existing explicit assessments/professionals/pathway/follow-up copy and “Choose a specialist” CTA retained; no two-click guarantee. | No claim of a confirmed two-click appointment. |
| CL-03 | Existing entity decoding retained; practice and session descriptions are no longer sliced by the clinic explorer. | Backend descriptions and trouble/practice associations remain unchanged. |
| PR-01 | Existing local display taxonomy retained: coaching outside Nutrition; Orthophonie/Psychomotricité in child development. | API IDs, categories on new API-only records and labels remain unchanged. |
| PR-02 | Existing safe rendering/entity decoding and local editorial corrections retained. | API Naturopathie/Hijama descriptions are untouched, including their clinical wording. |
| PR-03 | Existing real next-page anchors and server-rendered pagination retained, with page-specific metadata and live sitemap. | Catalogue totals remain dynamic; do not hardcode 19 as a permanent requirement. |
| NP-01 / NP-02 | Existing Casablanca assessment metadata, local article and clinically relevant available-practice recommendations retained. | API titles and summaries are not rewritten. |
| AN-01 / AN-03 | Existing all-specialty display, filtering and explicit profile-link semantics retained. | API specialty assignment/order is unchanged; no invented booking action. |
| AN-02 | Static therapist-total assertion remains removed. Existing routes/slugs preserved. | API names, Jamal Pro, Thomas’s slug and directory record counts remain unchanged per owner instruction. |
| AM-01 / AM-02 / AM-03 | Frontend rendering/integration preserved. | 4000-dhs text, 1000-MAD service, 1-MAD meeting, 5/100 aggregate and profile address remain API-owned. Public production API returned these same sampled values on November 15; a later switch must not be described as a proven fix. |
| HC-01 / HC-02 | Existing assistance/qualified-care distinction, emergency limitation and continuity/objective wording retained. Clinic’s remaining 24/7 assertion removed. | Actual operational qualifications, scope and availability need the responsible team’s approval. No emergency phone number invented. |
| HC-03 | Telephone/WhatsApp links retained. | Lead reception and handling are untested; no message/call made. |
| CO-02 / R10 | Previous unsupported Corporate technical guarantees removed; privacy policy corrected and shared factual CNDP notice published. | No security/hosting/audit certification is inferred from the API or this delivery. |
| CO-03 | Existing annual-offer clarification retained; no fixed unsupported monthly/weekly promise reintroduced. | Commercial scope and quotations remain sales/operations decisions. |
| CO-04 | Existing 30-minute conversation CTA and resources label retained; form consent added. | PDF contents, calendar completion and actual quote receipt remain separate acceptance. Original design is retained as instructed. |
| CO-05 | Shared business identity, social links/icons, CNDP notice and cookie-preferences control now consistent across both footer variants. | Page-specific footer layouts remain intact. |
| Additional: staging | Metadata override bug fixed; robots and HTTP header protections strengthened. | Apply this artifact to staging and verify actual response headers/meta after deployment. These controls prevent indexation; they are not access authentication. |
| Additional: privacy | Heading/body defect corrected in both locales; collection purpose and consent visible. | This implements the requested website presentation; it is not independent legal certification. |
| Additional: cookies | Existing locale-pinned banner, refusal and reopen controls retained; policy copy now matches them. | Real GA-property receipt and all third-party cookie behavior require configured staging acceptance. |
| Mobile/performance | Browser QA and validation evidence are recorded separately for this delivery. | Do not substitute a basic responsive check for Lighthouse/field performance measurement or controlled delivery tests. |

## Verification and delivery — completed November 16

- Automated suite: **175 passed, 0 failed**. Production TypeScript gate passed. Scoped ESLint and diff whitespace checks passed.
- Production build: **passed**, `npm run build -- --webpack`, **180 generated pages** plus dynamic/on-demand routes. The first attempt failed inside the Google font loader; the unchanged retry compiled and completed successfully. No font mocks or dependency patches were used.
- Fresh local production HTTP acceptance: **117 checks passed, zero issues** across 23 scoped FR/EN page URLs, robots, CNDP presence, collection consent markup, assessment intent, local taxonomy, relevant links, pagination, canonical sitemap and the three cited 301 redirects. The sitemap contained 245 entries; this is not a claim of a complete 245-page crawl. Shop was excluded from acceptance.
- Browser QA: eight mobile pages at width 390 and six desktop pages at width 1280 had no horizontal overflow, one H1 and the CNDP notice. Contact consent native validity changed from missing to satisfied when checked, without submission. Corporate consent was present in both locales. French cookie controls rendered in French; refusal left zero analytics scripts. Final desktop console inspection returned no errors. Evidence: `2026-11-15-browser-checks.json`.
- The API-authority regression still passes, and Git shows no modifications to API routes, professional/practice data adapters, or patient authentication. API values and backend selection were preserved.

- Regression coverage: `tests/launch-acceptance.test.mjs` checks staging/production indexing decisions and semantic privacy-section pairing in both locales. Existing `professional-api-authority` tests ensure API prices and profile information remain unchanged.
- Read-only local HTTP acceptance: `node scripts/verify-nov15-audit.mjs http://localhost:3000`. Results: `2026-11-15-verification.json`. It uses GET only and performs no submissions.
- These are fresh checks of this local delivery, not evidence that the external dev website was updated. Local mobile Lighthouse measurements are now recorded separately; mobile performance is still below target. Real GA receipt, complete historical inventory and controlled notification/cancellation acceptance remain open.
- Leave `WENAYA_API_URL` on the current dev API. Keep `WENAYA_INDEXABLE=false` on staging even when it later uses production data. A production cutover requires a new deployed-content/auth/booking acceptance pass.
- No commit, push or deployment was performed by this implementation step. The existing unrelated `nutrition-download.jpg` is preserved.

## November 16 — extended local completion

- Deployment owner confirmed: Jamal deploys manually. The owner requested local completion only. See `2026-11-16-jamal-handoff.md`.
- Added five mocked contact/Corporate contract checks covering payload normalization, rejection/error handling and Sanctum 419 reseeding/retry. No external request was submitted; backend and BFF implementation contracts remain unchanged.
- Prioritized the hero poster, deferred decorative video startup, respected reduced motion/data-saving connections, and paused the sequence when offscreen. Mobile and reduced-motion visitors receive immediately visible hero copy rather than a hydration-time entrance animation. Deferred additional below-fold animations.
- Corrected low-contrast bronze labels/links in the homepage method, assessment, quick-access and expert sections. The mobile language-control accessible name now includes its visible FR/EN label.
- Expanded migration verification to the current in-scope sitemap, all 20 saved historical URLs and literal configured redirects. Removed 18 stale demo booking aliases whose corresponding profile destinations returned 404. They now return a direct 404; no practitioner replacement or backend record was invented. Nadine Kita aliases remain. Detailed results are in the November 16 JSON/CSV matrix.
- Lighthouse reports include cold mobile measurements before/after changes. Results are diagnostic localhost lab measurements, not deployed field performance or a claim that every accessibility criterion is satisfied. Intentional staging noindex lowers the SEO category; unauthenticated `/api/auth/me` returns an expected 401. Neither protection was weakened to raise scores.

Final migration acceptance: **343 URLs checked, zero issues**, including **239 current in-scope sitemap URLs**, **20 saved historical URLs** and **18 retired demo booking aliases returning direct 404**. Counts overlap by source; six shop entries were excluded. Search Console coverage remains a documented external gap, not a hidden pass.

Final local mobile Lighthouse: **Performance 52 / Accessibility 100 / Best practices 96 / SEO 69**. FCP 1.66 s, LCP 4.93 s, TBT 1.76 s, CLS 0.016; measured transfer 0.62 MB versus baseline 6.32 MB. Baseline performance was 54; no overall score improvement is claimed. The intermediate run scored 43 under different host load. Video deferral reduces initial transfer, not eventual full video bytes. All three runs are retained in `2026-11-16-performance-summary.json`; raw HTML/JSON reports are local ignored artifacts. Remaining mobile render/JavaScript work is explicitly open. Automated accessibility has no reported failures on the final homepage run.
