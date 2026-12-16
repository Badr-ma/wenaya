/**
 * Online checkout link validation and navigation.
 *
 * Laravel (payments service) generates exactly two checkout link shapes and
 * this module accepts ONLY those two, each on its strictly allowlisted base:
 *
 *   Branded — `{origin}/p/{43 base64url chars}`
 *     Origins come from `NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL` and
 *     `NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL` (Laravel: `PAYMENTS_WENAYA_PUBLIC_URL`,
 *     `PAYMENTS_YOLO_PUBLIC_URL`). The configured value must be a bare HTTPS
 *     origin (no path, no credentials, no query/fragment).
 *
 *   Legacy — `{base}[/path-prefix]/pay/{64 lower-case hex chars}`
 *     Base comes from `NEXT_PUBLIC_PAYMENTS_PUBLIC_URL` (Laravel:
 *     `PAYMENTS_PUBLIC_URL`). The base may carry a path prefix so existing
 *     deployments keep working on rollback; the payment base is independent
 *     of `WENAYA_API_URL` (the API base) on purpose — never derive one from
 *     the other.
 *
 * Security properties:
 *   - Strict allowlist per format: the host is never taken from the response,
 *     URL parameters, suffix checks or a path-only regex. Unknown hosts,
 *     lookalikes, userinfo, unconfigured ports, query/fragment delimiters,
 *     whitespace, control characters, backslashes, dot segments, percent
 *     escapes, extra paths, mixed formats and relative or non-HTTPS
 *     destinations are all rejected.
 *   - Unsafe raw input is rejected BEFORE URL normalization so dot segments
 *     or escapes cannot be laundered into an allowed path.
 *   - Sandbox/staging works by pointing the keys at the explicit sandbox
 *     origins — never wildcards.
 *   - An unset or invalid key simply disables that format (fail closed);
 *     no fallback host exists anywhere.
 *
 * The `NEXT_PUBLIC_*` values are build-time public settings: they may contain
 * only trusted PUBLIC payment-page destinations, never server secrets or
 * internal URLs. Changing them requires a rebuild (Next.js inlines
 * `NEXT_PUBLIC_*` at build time). See README → Online payments.
 *
 * On success the browser navigates exactly once, to the exact validated URL.
 * No automatic retries, no provider selection, no browser-side settlement,
 * no token logging, no analytics. Errors stay generic for callers.
 */

/** Branded checkout path: `/p/` + exactly 43 base64url characters. */
const BRANDED_PATH = /^\/p\/[A-Za-z0-9_-]{43}$/;

/** Legacy checkout token: exactly 64 lower-case hex characters. */
const LEGACY_TOKEN = /^[a-f0-9]{64}$/;

/**
 * Printable ASCII only (0x21–0x7E): rejects whitespace, C0/DEL control
 * characters and invisible Unicode (zero-width spaces, NBSPs, BOMs) that the
 * URL parser would strip, remap or pass through IDNA normalization.
 */
const PRINTABLE_ASCII = /^[!-~]+$/;

/**
 * Structure characters that normalization could launder: backslashes, percent
 * escapes, query/fragment delimiters (a BARE trailing `?` or `#` parses to an
 * empty search/hash and would otherwise slip through), every userinfo form —
 * `https://@host` parses away its empty credentials — and wildcards.
 */
const RAW_STRUCTURE = /[\\%?#@*]/;

/** Dot segments (`/../`, `/./`) erased by normalization. */
const RAW_DOT_SEGMENT = /(^|\/)\.\.?(\/|$)/;

/**
 * Rejects malformed raw URL text BEFORE parsing. Normalization silently
 * repairs missing authority slashes (`https:/host`), extra slashes
 * (`https:///host`), empty userinfo and invisible Unicode characters, which
 * would otherwise validate against a trusted origin; an exact lowercase
 * `https://` prefix with a non-`/` authority start rules the slash forms out.
 */
function isMalformedRawUrl(value: string): boolean {
  return !PRINTABLE_ASCII.test(value) || RAW_STRUCTURE.test(value) ||
    RAW_DOT_SEGMENT.test(value) || !value.startsWith("https://") || value.charAt(8) === "/";
}

/** One allowlisted base: exact origin plus optional legacy path prefix. */
interface TrustedBase {
  /** Exact `URL.origin` — scheme + host + (configured) port, nothing else. */
  origin: string;
  /** Normalized path prefix ("" when the configured base has no path). */
  prefix: string;
}

/** Resolved allowlist: which origins may serve which checkout format. */
export interface CheckoutAllowlist {
  /** Origins allowed to serve `/p/{43 base64url}` checkout pages. */
  branded: TrustedBase[];
  /** Bases allowed to serve `{prefix}/pay/{64 hex}` checkout pages. */
  legacy: TrustedBase[];
}

/** Raw values of the three public payments settings (all optional). */
export interface PaymentsUrlConfig {
  /** `NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL` — Wenaya branded origin. */
  wenaya?: string;
  /** `NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL` — Yolo branded origin. */
  yolo?: string;
  /** `NEXT_PUBLIC_PAYMENTS_PUBLIC_URL` — legacy base (+ optional prefix). */
  legacy?: string;
}

/** Parses one configured base. Returns null when unset or invalid (fail closed). */
function parseTrustedBase(raw: string | undefined): TrustedBase | null {
  if (typeof raw !== "string") return null;
  const value = raw.trim();
  if (!value || isMalformedRawUrl(value)) return null;
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password ||
      parsed.search !== "" || parsed.hash !== "") return null;
  // A path prefix must be real segments: "/base/" (one trailing slash) is
  // normalized, but "//" and interior empty segments are malformed.
  if (parsed.pathname !== "/" && (parsed.pathname.endsWith("//") || parsed.pathname.includes("//"))) {
    return null;
  }
  const prefix = parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/+$/, "");
  return { origin: parsed.origin, prefix };
}

/**
 * Builds the strict allowlist from the three public payments settings.
 * Invalid entries are dropped (that format stays disabled), never corrected.
 */
export function buildCheckoutAllowlist(config: PaymentsUrlConfig): CheckoutAllowlist {
  const branded: TrustedBase[] = [];
  for (const raw of [config.wenaya, config.yolo]) {
    const base = parseTrustedBase(raw);
    // Branded bases must be bare origins — a configured path invalidates them.
    if (base && base.prefix === "") branded.push(base);
  }
  const legacyBase = parseTrustedBase(config.legacy);
  return { branded, legacy: legacyBase ? [legacyBase] : [] };
}

/**
 * Validates a raw checkout URL against the allowlist. Returns the parsed URL
 * on success (navigate to its `href`), or null on any rejection.
 */
export function validateCheckoutUrl(raw: unknown, allowlist: CheckoutAllowlist): URL | null {
  if (typeof raw !== "string" || raw.length === 0) return null;
  // Reject malformed raw input BEFORE normalization can launder it.
  if (isMalformedRawUrl(raw)) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null; // relative or unparsable destinations
  }
  if (url.protocol !== "https:" || url.username || url.password ||
      url.search !== "" || url.hash !== "") return null;
  const { pathname } = url;
  for (const base of allowlist.branded) {
    if (url.origin === base.origin && BRANDED_PATH.test(pathname)) return url;
  }
  for (const base of allowlist.legacy) {
    if (url.origin !== base.origin) continue;
    const payPrefix = `${base.prefix}/pay/`;
    if (!pathname.startsWith(payPrefix)) continue;
    if (LEGACY_TOKEN.test(pathname.slice(payPrefix.length))) return url;
  }
  return null;
}

/**
 * Resolves the allowlist from the build-time public payments settings.
 * The `process.env.NEXT_PUBLIC_*` reads stay literal member expressions so
 * Next.js can inline them into client bundles at build time — do not
 * destructure or route them through a helper parameter. Exported for the
 * payment BFF routes, which apply the same policy before relaying a
 * successful checkout URL (server-side defense in depth; the browser
 * re-validates at navigation time regardless).
 */
export function checkoutAllowlistFromEnv(): CheckoutAllowlist {
  return buildCheckoutAllowlist({
    wenaya: process.env.NEXT_PUBLIC_PAYMENTS_WENAYA_PUBLIC_URL,
    yolo: process.env.NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL,
    legacy: process.env.NEXT_PUBLIC_PAYMENTS_PUBLIC_URL,
  });
}

/**
 * Validates a checkout URL received from an API response and navigates once.
 * Throws a generic error on any rejection; callers surface it as-is.
 */
export function openCheckout(value: unknown) {
  if (typeof value !== "string") throw new Error("Payment unavailable");
  const url = validateCheckoutUrl(value, checkoutAllowlistFromEnv());
  if (!url) throw new Error("Invalid checkout URL");
  window.location.assign(url.href);
}

export async function startCheckout(kind: "appointment" | "group", id: number) {
  const response = await fetch("/api/payments/checkout", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, id, key: crypto.randomUUID() }),
    credentials: "same-origin", cache: "no-store", redirect: "error",
  });
  if (!response.ok) throw new Error("Payment unavailable");
  openCheckout((await response.json()).url);
}
