import { WENAYA_WEBSITE_USER_AGENT } from "@/lib/api/website-user-agent";
import { forwardPurchase } from "@/lib/forward-purchase";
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
import { browserCookieHeader, isSecureRequest, relayableSetCookies, statefulRequestHeaders } from "@/lib/patient-auth/cookies";
import { readXsrfHeaderFromCookie } from "@/lib/patient-auth/csrf";
import { seedPatientCsrf } from "@/lib/patient-auth/transport";
import { applyReseedCookies } from "@/lib/patient-auth/cookies";
import { validatePurchase } from "@/lib/products/purchase-validation";
import { canSubmitProductPurchases } from "@/lib/products/product-api-base";
import { PUBLIC_SHOP_COMPANY_SLUG } from "@/lib/products/api-adapter";
import { checkoutAllowlistFromEnv, validateCheckoutUrl } from "@/lib/online-checkout";

export const dynamic = "force-dynamic";

/** Privacy headers on every response this route emits (successes and failures). */
const PAYMENT_RESPONSE_HEADERS = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
} as const;

const AUTH_UPSTREAM_PATH = `/api/v2/${PUBLIC_SHOP_COMPANY_SLUG}/customer/products/purchase`;
const GUEST_UPSTREAM_PATH = `/api/v2/${PUBLIC_SHOP_COMPANY_SLUG}/public/products/guest-purchase`;
const TIMEOUT_MS = 15_000;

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
        "User-Agent": WENAYA_WEBSITE_USER_AGENT,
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
      headers: PAYMENT_RESPONSE_HEADERS,
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: true, message: "Invalid JSON body" }, { status: 400, headers: PAYMENT_RESPONSE_HEADERS });
  }

  const purchase = validatePurchase(body);
  if (!purchase) {
    return Response.json({ error: true, message: "Invalid purchase payload" }, { status: 400, headers: PAYMENT_RESPONSE_HEADERS });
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
    return Response.json({ error: true, message: "Purchase status unavailable" }, { status: 502, headers: PAYMENT_RESPONSE_HEADERS });
  }

  const status = result.response.status;
  const envelope = typeof json === "object" && json !== null && !Array.isArray(json)
    ? json as Record<string, unknown> : null;
  const knownOutcome = envelope && (typeof envelope.error === "boolean" ||
    (typeof envelope.data === "object" && envelope.data !== null));
  // Trusted-destination contract for card checkouts (Laravel ProductCheckout
  // always returns a string data.checkout_url): a successful answer — or any
  // non-error answer — for a CARD purchase must carry exactly one allowlisted
  // destination string. Missing, null, wrongly typed or untrusted values map
  // to a generic 502: the destination is never echoed and nothing suggests
  // repeating the purchase. COD (no link needed) and genuine error envelopes
  // are untouched.
  const cardPurchase = purchase.body.payment_method === "CARD";
  const data = envelope && typeof envelope.data === "object" && envelope.data !== null && !Array.isArray(envelope.data)
    ? envelope.data as Record<string, unknown> : null;
  const checkoutRaw = data?.checkout_url;
  const trustedCheckout = typeof checkoutRaw === "string"
    ? validateCheckoutUrl(checkoutRaw, checkoutAllowlistFromEnv())
    : null;
  const ambiguousCheckout = cardPurchase && envelope?.error !== true && !trustedCheckout;
  const res = Response.json(
    !ambiguousCheckout && envelope && status < 500 ? envelope : { error: true, message: "Upstream purchase response unavailable" },
    { status: ambiguousCheckout ? 502 : result.response.ok && !knownOutcome ? 502 : status, headers: PAYMENT_RESPONSE_HEADERS },
  );

  for (const sc of relayableSetCookies(result.setCookies, isSecureRequest(request))) {
    res.headers.append("Set-Cookie", sc);
  }

  return res;
}
