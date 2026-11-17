# Local frontend delivery for Jamal — November 16, 2026

The owner requested local completion only. Jamal handles deployment. This working tree has not been committed, pushed or deployed by this session. Deploy the reviewed working-tree changes, rather than assuming the remote branch already contains them. The unrelated `nutrition-download.jpg` is not part of this delivery.

## Configuration

- Keep the existing `WENAYA_API_URL` pointing at the current dev API. Do not change Laravel, database records, service prices, practitioner profiles, ratings, API descriptions or authentication contracts.
- Set `WENAYA_INDEXABLE=false` for staging **at build and runtime**. Keep production canonical URLs. The indexing policy also rejects dev API sources and preview hosts; this is deliberate.
- Keep the existing analytics, email and other private configuration. Never copy secrets into this handoff or into a public report.

## Local verification commands

From the repository root:

```powershell
npm test
npx tsc --noEmit
npm run build -- --webpack
npx next start -p 3000
```

In another terminal, while the local production server is running:

```powershell
node scripts/verify-nov15-audit.mjs http://localhost:3000
node scripts/verify-migration-local.mjs http://localhost:3000
```

The verification scripts accept localhost only and use GET requests. Contact, quote, booking, cancellation, email, SMS, WhatsApp and payment actions are not sent. Contact and Corporate payload/error/CSRF retry behavior is covered with isolated mocks in `tests/contact-route-contract.test.mjs`.

The existing Dockerfile is unchanged and uses its existing build command/start port 3006. The webpack command above is the locally verified build path; it is not an instruction to modify deployment infrastructure or the backend.

## After Jamal deploys

Check French and English home, clinic, contact, Corporate and privacy pages against this delivery. Confirm the CNDP notice, paired privacy sections, required collection consent, full explorer descriptions, shared social accounts and updated mobile language-control name are served.

Check staging responses for `X-Robots-Tag: noindex, nofollow, noarchive`, robots meta `noindex`, and `robots.txt` disallowing `/`. Leave these protections in place while using the dev API. Confirm sitemap canonicals stay on `https://www.wenaya.com`.

Use the migration matrix for the saved historical URLs and literal configured redirects. Eighteen stale demo booking aliases now return a direct 404 because their corresponding profiles do not exist; no replacement professional was invented. Nadine Kita's verified live booking aliases remain 301 redirects to her profile.

## Acceptance still requiring external evidence

- Actual contact/quote/appointment reception, therapist confirmation, notification and cancellation delivery: controlled accounts and delivery sinks are required.
- Analytics-property receipt after opt-in: requires the configured property and access to its evidence.
- Complete historical URL coverage: requires a Search Console, access-log or other historical export beyond the saved public sitemap.
- Performance: use the recorded local Lighthouse results as diagnostics, then measure the deployed artifact under representative conditions. Mobile performance is not declared closed.
- API content: remains owner-approved and unchanged. The sampled production API contained the same disputed profile prices/rating/address and practice descriptions, so switching APIs is not recorded as a verified content fix.

The full item-by-item disposition is in `2026-11-15-audit-resolution.md`.
