import { WENAYA_WEBSITE_USER_AGENT } from "./api/website-user-agent";
import { httpRequest } from "@/lib/http-request";
import { getApiBaseUrl } from "@/lib/api-base";
import type { StatefulHeaders } from "@/lib/patient-auth/cookies";

const TIMEOUT_MS = 15_000;

export async function forwardPurchase(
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
      "User-Agent": WENAYA_WEBSITE_USER_AGENT,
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
      redirect: "error",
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
