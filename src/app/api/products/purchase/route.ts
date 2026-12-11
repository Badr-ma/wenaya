import { httpRequest } from "@/lib/http-request";
/**
 * Product purchase BFF — forwards purchase requests to the Laravel V2 API.
 *
 * POST /api/products/purchase
 * Authenticated payload: { items: [{ slug, quantity }], address_id, payment_method?, notes? }
 * Guest payload:       { items: [{ slug, quantity }], guest: { name, phone, email? }, address: { ... }, payment_method?, notes? }
 */
import type { NextRequest } from "next/server";
import { getApiBaseUrl } from "@/lib/api-base";
import { browserCookieHeader, isSecureRequest, relayableSetCookies, statefulRequestHeaders, type StatefulHeaders } from "@/lib/patient-auth/cookies";
import { readXsrfHeaderFromCookie } from "@/lib/patient-auth/csrf";
import { seedPatientCsrf } from "@/lib/patient-auth/transport";
import { applyReseedCookies } from "@/lib/patient-auth/cookies";
import { validatePurchase } from "@/lib/products/purchase-validation";
import { canSubmitProductPurchases } from "@/lib/products/product-api-base";
import { PUBLIC_SHOP_COMPANY_SLUG } from "@/lib/products/api-adapter";

export const dynamic = "force-dynamic";

const AUTH_UPSTREAM_PATH = `/api/v2/${PUBLIC_SHOP_COMPANY_SLUG}/customer/products/purchase`;
const GUEST_UPSTREAM_PATH = `/api/v2/${PUBLIC_SHOP_COMPANY_SLUG}/public/products/guest-purchase`;
const TIMEOUT_MS = 15_000;

async function forwardPurchase(
  upstreamPath: string,
  body: unknown,
  cookieHeader: string | undefined,
  xsrfToken: string | null,
  stateful: StatefulHeaders
): Promise<{ response: Response; setCookies: string[] }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const headers = new Headers({
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "wenaya-website/1.0 (+https://www.wenaya.com)",
      company: "1",
    });
    if (cookieHeader) headers.set("Cookie", cookieHeader);
    if (xsrfToken) headers.set("X-XSRF-TOKEN", xsrfToken);
    if (stateful.referer) headers.set("Referer", stateful.referer);
    if (stateful.origin) headers.set("Origin", stateful.origin);

    const response = await httpRequest(`${getApiBaseUrl()}${upstreamPath}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const setCookies: string[] = [];
    if (typeof response.headers.getSetCookie === "function") {
      setCookies.push(...response.headers.getSetCookie());
    } else {
      response.headers.forEach((value, key) => {
        if (key.toLowerCase() === "set-cookie") setCookies.push(value);
      });
    }

    return { response, setCookies };
  } finally {
    clearTimeout(timer);
  }
}

async function forwardGuestPurchase(
  body: unknown
): Promise<{ response: Response; setCookies: string[] }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await httpRequest(`${getApiBaseUrl()}${GUEST_UPSTREAM_PATH}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "User-Agent": "wenaya-website/1.0 (+https://www.wenaya.com)",
        company: "1",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const setCookies: string[] = [];
    if (typeof response.headers.getSetCookie === "function") {
      setCookies.push(...response.headers.getSetCookie());
    } else {
      response.headers.forEach((value, key) => {
        if (key.toLowerCase() === "set-cookie") setCookies.push(value);
      });
    }

    return { response, setCookies };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: NextRequest): Promise<Response> {
  if (!canSubmitProductPurchases()) {
    return Response.json({ error: true, code: "PURCHASE_ENVIRONMENT_MISMATCH" }, {
      status: 409,
      headers: { "Cache-Control": "no-store" },
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: true, message: "Invalid JSON body" }, { status: 400 });
  }

  const purchase = validatePurchase(body);
  if (!purchase) {
    return Response.json({ error: true, message: "Invalid COD purchase payload" }, { status: 400 });
  }

  let result: { response: Response; setCookies: string[] };
  let json: unknown;
  try {
    if (purchase.kind === "guest") {
      // Public guest endpoint: no patient cookie / CSRF required.
      result = await forwardGuestPurchase(purchase.body);
    } else {
      let cookieHeader = browserCookieHeader(request);
      let xsrfToken = readXsrfHeaderFromCookie(request);

      const stateful = statefulRequestHeaders(request);
      result = await forwardPurchase(AUTH_UPSTREAM_PATH, purchase.body, cookieHeader, xsrfToken, stateful);

      // Single CSRF self-heal retry, mirroring the patient-auth transport.
      if (result.response.status === 419) {
        const reseed = await seedPatientCsrf(cookieHeader, stateful);
        const applied = applyReseedCookies(cookieHeader, reseed.setCookies);
        cookieHeader = applied.cookieHeader;
        if (applied.xsrfToken) xsrfToken = applied.xsrfToken;

        const retry = await forwardPurchase(AUTH_UPSTREAM_PATH, purchase.body, cookieHeader, xsrfToken, stateful);
        retry.setCookies.unshift(...reseed.setCookies);
        result = retry;
      }
    }
    json = await result.response.json().catch(() => null);
  } catch {
    return Response.json({ error: true, message: "Purchase status unavailable" }, { status: 502 });
  }

  const status = result.response.status;
  const envelope = typeof json === "object" && json !== null && !Array.isArray(json)
    ? json as Record<string, unknown> : null;
  const knownOutcome = envelope && (typeof envelope.error === "boolean" ||
    (typeof envelope.data === "object" && envelope.data !== null));
  const res = Response.json(
    envelope && status < 500 ? envelope : { error: true, message: "Upstream purchase response unavailable" },
    { status: result.response.ok && !knownOutcome ? 502 : status },
  );

  for (const sc of relayableSetCookies(result.setCookies, isSecureRequest(request))) {
    res.headers.append("Set-Cookie", sc);
  }

  return res;
}
