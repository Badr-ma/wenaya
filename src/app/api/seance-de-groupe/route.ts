import type { NextRequest } from "next/server";
import { getActiveGroupSessionsResult } from "@/lib/group-sessions-active";
import { createGroupSessionsFeedResponse } from "@/lib/group-sessions-feed-response";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale") === "en" ? "en" : "fr";

  try {
    const result = await getActiveGroupSessionsResult(locale, { fresh: true });
    return createGroupSessionsFeedResponse(result);
  } catch {
    return createGroupSessionsFeedResponse({ sessions: [], loadError: true });
  }
}
