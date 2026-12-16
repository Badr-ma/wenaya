# Wenaya

French-first (FR/EN) wellness clinic website — Next.js App Router, TypeScript, Tailwind CSS.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build (static pre-render where possible)
- `npm run start` — serve the production build (`next start`)
- `npm run lint` — ESLint (`eslint`)

## Routing

- `/` — homepage (French), `/en` — English mirror
- `/pratiques[/slug]` — practices catalogue + detail pages
- `/seance-de-groupe[/slug]` — group sessions + detail pages
- `/professional[/slug]` — specialists + detail pages
- `/produits[/slug]`, `/panier`, `/checkout` — product (shop) pages
- `/about`, `/corporate`, `/blog`, `/articles` + their `/en` mirrors
- `/admin` — internal content management interface

## Environment variables

Names only — see `src/app/api`, `src/lib/*` and `.env.example` expectations for usage.

Required for production:

- `ADMIN_SECRET` — HMAC secret used to sign/verify the admin auth token. **Required**; admin auth fails loudly when missing (no fallback value).

Required backend API base URL (server-only; **no hardcoded fallbacks** — the app fails fast at startup when missing; see `.env.example`):

- `WENAYA_API_URL` — the ONE shared backend base URL; drives every server-side API consumer (professionals, contact, blog, patient auth, practices)

Required for CMS/admin data persistence (`getRedis`):

- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

Optional:

- `NEXT_PUBLIC_SITE_URL` — canonical site URL (defaults to `https://www.wenaya.com`)
- `WENAYA_INDEXABLE=false` — keep staging out of search results, even when testing against production data. Development API deployments and preview environments are always noindex. Production indexing requires the production site and API hosts.
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION` — analytics/search-console hooks
- `ADMIN_SEED_USERNAME`, `ADMIN_SEED_PASSWORD`, `ADMIN_SEED_NAME` — used by the `src/scripts/seed-admin.ts` user-seeding script

## Data sources

- **Practices** — sourced from the live Wenaya backend API (`GET /api/v1/getAllPublicSpecialitiesWithPaginate`), with a local fallback dataset when the API is unreachable. Detail slugs remain canonical ASCII.
- **Blog** — filesystem-backed MDX content (`src/lib/blog`).
- **Specialists** — local/demo dataset (`src/lib/specialistes.ts`); booking is frontdoor-only for now.
- **Contact forms** — stub endpoint (`/api/contact`) with no backend transport yet.
- **Patient sign-in** (`/login`) — presentation-only; submit is disabled by design until a real patient-auth backend exists.

## Product status

- **Content management (CMS)** — FUTURE product workstream. The homepage currently renders through the active CMS pipeline (`getHomepagePublished` → `HomepageRenderer`); `/admin` exposes an internal editor. Re-architecting/removing this wiring is tracked separately.
- **Shop (`/produits`, `/panier`, `/checkout`)** — FUTURE product workstream. Product data is a local adapter; checkout is a placement page awaiting real payment integration. Presentation can be refined, but shop architecture changes are tracked separately.

## Online payments

Laravel handles checkout. The footer uses the supplied banner at `public/payments/payzone.png` and the localized `/terms-of-sale` page. Edit `src/content/terms-of-sale.json` for the business review. The draft is excluded from indexing. See `webackend/docs/payment-operations.md` for setup and release checks.

### Checkout link validation

`src/lib/online-checkout.ts` accepts exactly the two link shapes Laravel generates, each on its own strictly allowlisted base, and rejects everything else (unknown/lookalike hosts, userinfo, unconfigured ports, query/fragment — including a bare trailing `?` or `#`, whitespace, control and invisible Unicode characters, backslashes, dot segments, percent escapes, extra paths, mixed formats, relative or non-HTTPS destinations, and malformed authority forms like missing/extra slashes or an empty `https://@host` userinfo). Unsafe raw input is rejected before URL normalization, in both directions: candidate URLs and the configured bases are held to the same raw-form rules. The browser navigates once, to the exact validated URL; errors stay generic.

Both payment BFF routes enforce the same policy before returning a successful checkout URL to the browser (`src/app/api/payments/checkout/route.ts` → `data.url`, `src/app/api/products/purchase/route.ts` → `data.checkout_url`): a successful upstream answer with an untrusted destination becomes a generic `502` and the URL is never echoed — no retry encouragement. Upstream errors, COD invoices, cookie/CSRF relay and `no-store`/`no-referrer` are unchanged, and the browser re-validates at navigation time regardless.

- **Branded** — `{origin}/p/{43 base64url chars}`, origin allowlisted by:
  - `NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL` (Laravel `PAYMENTS_WENAYA_PUBLIC_URL`)
  - `NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL` (Laravel `PAYMENTS_YOLO_PUBLIC_URL`)
  - Must be a bare HTTPS origin (at most one trailing slash; no path, credentials, query/fragment, or wildcards).
- **Legacy (rollback)** — `{base}[/path-prefix]/pay/{64 lower-case hex chars}`, base allowlisted by:
  - `NEXT_PUBLIC_PAYMENTS_PUBLIC_URL` (Laravel `PAYMENTS_PUBLIC_URL`)
  - May carry a path prefix so existing deployments keep working when Laravel still emits legacy links; paths are matched against the exact configured prefix, and an unprefixed `/pay/…` is accepted only when the base has no prefix. Independent of `WENAYA_API_URL` — the payment base and API base may differ; never derive one from the other.

Rules for these keys:

- **Default: unset → that format is disabled (fail closed).** Card checkout needs the matching key set; COD flows never touch them. No fallback host exists in code.
- Malformed settings (missing/extra slashes, empty userinfo, empty query/fragment delimiters, wildcards, dot segments, empty path segments) are rejected and disable their format rather than being corrected.
- These are `NEXT_PUBLIC_*` build settings: set trusted **public** payment-page destinations only (never internal URLs or secrets) and **rebuild after changing them** — Next.js inlines them at build time. Dev reads them from `.env` on restart.
- Sandbox/staging and non-default ports keep working by pointing the keys at the explicit sandbox origins / `host:port` bases. No wildcards are supported or needed.
