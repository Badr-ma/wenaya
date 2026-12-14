import type { NextRequest } from "next/server";
import { forwardPurchase } from "@/lib/forward-purchase";
import { browserCookieHeader, isSecureRequest, relayableSetCookies, statefulRequestHeaders, applyReseedCookies } from "@/lib/patient-auth/cookies";
import { readXsrfHeaderFromCookie } from "@/lib/patient-auth/csrf";
import { seedPatientCsrf } from "@/lib/patient-auth/transport";

export async function POST(request: NextRequest) {
  const input = await request.json().catch(() => null);
  if (!input || !["appointment", "group"].includes(input.kind) ||
    !Number.isSafeInteger(input.id) || input.id <= 0 || typeof input.key !== "string") {
    return Response.json({ error: true }, { status: 422 });
  }
  const { kind, id, key } = input;
  const stateful = statefulRequestHeaders(request);
  let cookies = browserCookieHeader(request);
  let token = readXsrfHeaderFromCookie(request);
  const issued: string[] = [];
  try {
    for (let n = 0; n < 2; n++) {
      if (!token) {
        const seed = await seedPatientCsrf(cookies, stateful);
        issued.push(...seed.setCookies);
        const updated = applyReseedCookies(cookies, seed.setCookies);
        cookies = updated.cookieHeader;
        token = updated.xsrfToken ?? null;
      }
      const result = await forwardPurchase("/api/v1/customer/payments/checkout", { kind, id, key }, cookies, token, stateful);
      if (result.response.status === 419 && n === 0) {
        token = null;
        continue;
      }
      const url = result.response.ok && (await result.response.json())?.data?.url;
      const response = Response.json(url ? { url } : { error: true }, {
        status: url ? 200 : result.response.ok ? 502 : result.response.status,
        headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
      });
      for (const cookie of relayableSetCookies([...issued, ...result.setCookies], isSecureRequest(request))) {
        response.headers.append("Set-Cookie", cookie);
      }
      return response;
    }
  } catch {
    return Response.json({ error: true }, { status: 502 });
  }
  return Response.json({ error: true }, { status: 419 });
}
