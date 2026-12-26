import { WENAYA_WEBSITE_USER_AGENT } from "./website-user-agent";
import { httpRequest } from "@/lib/http-request";
/**
 * Shared server-side GET-only client for the public Wenaya (Laravel) API.
 *
 * Foundation for all future read adapters (specialists, cares, troubles,
 * articles, group sessions…). Only ONE conversation pattern lives here:
 *   GET {base}{path}?{query}  →  `Accept: application/json`  →  parse envelope
 *
 * Conventions (formalized in `wenaya-api-integration-master-plan.md` §G):
 *   - resolved ONLY on the server — imported by SSR/prerender code and the
 *     `/api/*` BFF proxies, never by "use client" components. Keep it that way:
 *     a client bundle must not contain the backend host.
 *   - base URL from env (`WENAYA_API_URL`, see `.env.example`); no hardcoded
 *     fallback — the app fails fast when the variable is missing.
 *   - public read endpoints carry NO Authorization header and NO credentials;
 *     auth is out of scope for this module (the admin Bearer client lives in
 *     `./api-http.ts` and must stay isolated).
 *   - response shape is the Laravel envelope `{ error, message, data }`
 *     (see `./types.ts`); shape *validation* stays in the domain adapter that
 *     owns the payload (e.g. `practice-adapter.ts` / `practices-api.ts`).
 */
import { getApiBaseUrl } from "../api-base";
import type { LaravelEnvelope } from "./types";

/**
 * Backend base URL — lazily resolved from the ONE shared `WENAYA_API_URL`
 * environment variable (via `../api-base`). Lazy so client bundles that
 * transitively import this module never evaluate the env var at module load.
 *
 * NOTE: this is the DEFAULT base. A domain adapter that must target a
 * DIFFERENT backend (e.g. Blog → dev API) passes its own `baseUrl` per
 * request (see `WenayaApiRequestOptions.baseUrl`) — it must never inherit
 * this practices-oriented default.
 */
/** Lazily-resolved backend base URL (memoized in `../api-base`). */
export function getWenayaApiBase(): string {
  return getApiBaseUrl();
}

/** Every public endpoint is versioned under /api/v1. */
export const WENAYA_API_VERSION_PREFIX = "/api/v1";

/** Default per-request timeout — guards against a hung upstream connection. */
export const WENAYA_API_DEFAULT_TIMEOUT_MS = 15_000;

export interface WenayaApiRequestOptions {
  /** Query params to serialize (null/undefined entries are skipped). */
  query?: Record<string, string | number | boolean | null | undefined>;
  /**
   * Target base URL for THIS request, overriding `getWenayaApiBase()`.
   * Domain adapters that resolve to a different backend (e.g. Blog → DEV)
   * set it explicitly so the shared practices-oriented default is never used.
   */
  baseUrl?: string;
  /** Per-request timeout in ms (default `WENAYA_API_DEFAULT_TIMEOUT_MS`). */
  timeoutMs?: number;
  /** Next.js Data Cache revalidation window in seconds, when set. */
  revalidate?: number;
  /** Opt this request out of the Next.js Data Cache. */
  cache?: RequestCache;
  /** Extra headers merged over the default `Accept: application/json`. */
  headers?: HeadersInit;
  /** External abort signal (e.g. from a caller's AbortController). */
  signal?: AbortSignal;
}

/** Typed error for HTTP-level and transport-level failures. */
export class WenayaApiError extends Error {
  /** HTTP status when the failure was a non-2xx response; null otherwise. */
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "WenayaApiError";
    this.status = status;
  }
}

function toQueryString(query?: WenayaApiRequestOptions["query"]): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === null || value === undefined) continue;
    params.set(key, String(value));
  }
  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
}

/** Merge the caller's headers over `Accept: application/json` (both HeadersInit forms). */
function buildFetchHeaders(extra?: HeadersInit): Headers {
  const headers = new Headers({
    Accept: "application/json",
    "User-Agent": WENAYA_WEBSITE_USER_AGENT,
    company: "1",
  });
  if (extra) {
    for (const [key, value] of new Headers(extra)) {
      headers.set(key, value);
    }
  }
  return headers;
}

/**
 * Perform a GET against the shared Wenaya API base.
 *
 * Throws `WenayaApiError` on: non-2xx response (status set), an upstream that
 * returns something the JSON parser cannot read, or timeout/abort (status
 * null). 2xx responses are returned as the raw parsed JSON — envelope-level
 * shape validation is left to the calling domain module.
 *
 * The `revalidate` option is forwarded as the Next.js fetch `next.revalidate`
 * hint (harmless / ignored outside a Next runtime, e.g. in the verification
 * harness). TypeScript accepts it via the local intersection so this file also
 * type-checks under a plain Node tsconfig without Next's global augmentation.
 */
type NextFetchRequestInit = RequestInit & { next?: { revalidate?: number }; };

export async function wenayaApiGet<T = unknown>(
  path: string,
  options: WenayaApiRequestOptions = {}
): Promise<T> {
  if (path === "" || path === "/" || !path.startsWith(WENAYA_API_VERSION_PREFIX)) {
    throw new WenayaApiError(
      `Wenaya API path must start with "${WENAYA_API_VERSION_PREFIX}": "${path}"`
    );
  }

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? WENAYA_API_DEFAULT_TIMEOUT_MS;
  const timeoutTimer = setTimeout(() => controller.abort(), timeoutMs);
  if (options.signal) {
    if (options.signal.aborted) {
      controller.abort();
    } else {
      options.signal.addEventListener("abort", () => controller.abort(), { once: true });
    }
  }

  const init: NextFetchRequestInit = {
    method: "GET",
    headers: buildFetchHeaders(options.headers),
    signal: controller.signal,
  };
  if (options.cache) {
    init.cache = options.cache;
  } else if (options.revalidate != null) {
    init.next = { revalidate: options.revalidate };
  }

  try {
    const base = options.baseUrl?.replace(/\/+$/, "") ?? getWenayaApiBase();
    const response = await httpRequest(`${base}${path}${toQueryString(options.query)}`, init);

    if (!response.ok) {
      throw new WenayaApiError(`Wenaya API HTTP ${response.status} for ${path}`, response.status);
    }

    try {
      return (await response.json()) as T;
    } catch {
      throw new WenayaApiError(`Wenaya API returned non-JSON for ${path}`);
    }
  } catch (error) {
    if (error instanceof WenayaApiError) throw error;
    // Timeout / external abort surface as an AbortError in Node & browsers.
    if (error instanceof Error && error.name === "AbortError") {
      throw new WenayaApiError(`Wenaya API request aborted for ${path}`);
    }
    throw error;
  } finally {
    clearTimeout(timeoutTimer);
  }
}

export type { LaravelEnvelope };
