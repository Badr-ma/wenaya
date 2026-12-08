import type { GroupSession } from "@/lib/group-sessions";

export interface GroupSessionsFeedResult {
  sessions: GroupSession[];
  loadError: boolean;
}

/** Keep the public feed's success and failure HTTP contracts in one place. */
export function createGroupSessionsFeedResponse(result: GroupSessionsFeedResult): Response {
  if (result.loadError) {
    return Response.json(
      { error: "Group sessions are temporarily unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(
    { sessions: result.sessions },
    { headers: { "Cache-Control": "no-store" } },
  );
}
