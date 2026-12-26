import { WENAYA_WEBSITE_USER_AGENT } from "@/lib/api/website-user-agent";
import { NextResponse, type NextRequest } from "next/server";
import { getApiBaseUrl } from "@/lib/api-base";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const company = request.nextUrl.searchParams.get("company") ?? "1";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetch(`${getApiBaseUrl()}/api/v1/getAllPublicSpecialities`, {
      method: "GET",
      headers: { Accept: "application/json", "User-Agent": WENAYA_WEBSITE_USER_AGENT, company },
      signal: controller.signal,
      cache: "no-store",
    });
    const text = await response.text();
    let json: unknown = null;
    if (text) {
      try {
        json = JSON.parse(text) as unknown;
      } catch {
        json = null;
      }
    }
    if (response.ok && (!json || typeof json !== "object" ||
        ("error" in json && json.error === true) ||
        !("data" in json && Array.isArray(json.data)))) {
      return NextResponse.json({ error: true, message: "Invalid response" }, {
        status: 502,
        headers: { "Cache-Control": "private, no-store" },
      });
    }
    return NextResponse.json(json ?? { error: true, message: "Invalid response" }, {
      status: response.status,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return NextResponse.json({ error: true, message: "Service unavailable" }, { status: 502 });
  } finally {
    clearTimeout(timer);
  }
}
