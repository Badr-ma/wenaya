import { NextResponse, type NextRequest } from "next/server";
import { PATIENT_AUTH_ENABLED } from "@/lib/patient-auth/config";
import { browserCookieHeader, isSecureRequest, relayableSetCookies, statefulRequestHeaders } from "@/lib/patient-auth/cookies";
import { readXsrfHeaderFromCookie } from "@/lib/patient-auth/csrf";
import { submitPatientLogout } from "@/lib/patient-auth/transport";
import { mapPatientOutcome, notEnabledResponse } from "@/lib/patient-auth/response";

/**
 * POST /api/auth/logout
 *
 * Auth is enabled by default (`PATIENT_AUTH_ENABLED`). Set the env var to
 * "false" to return a normalized 403 `{ success: false, type: "not-enabled" }`.
 * When enabled it forwards `POST /customer/logout` with the browser's Sanctum
 * cookies and a single CSRF self-healing cycle, relaying any session-clearing
 * `Set-Cookie` back to the browser. The BFF stores nothing.
 */
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!PATIENT_AUTH_ENABLED) {
    const built = notEnabledResponse();
    return NextResponse.json(built.body, { status: built.status });
  }

  const result = await submitPatientLogout({
    cookieHeader: browserCookieHeader(request),
    xsrfHeader: readXsrfHeaderFromCookie(request),
    ...statefulRequestHeaders(request),
  });
  const built = mapPatientOutcome(result.outcome);

  const res = NextResponse.json(built.body, { status: built.status });
  for (const sc of relayableSetCookies(result.setCookies, isSecureRequest(request))) {
    res.headers.append("Set-Cookie", sc);
  }
  return res;
}