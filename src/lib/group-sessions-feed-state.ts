import type { GroupSession, GroupSessionLocale } from "./group-sessions";

/** All group-session surfaces share this locale-scoped SWR cache key. */
export function groupSessionsFeedKey(locale: GroupSessionLocale): string {
  return `/api/seance-de-groupe?locale=${locale}`;
}

/** SWR revalidates on lifecycle events; periodic polling is intentionally off. */
export const GROUP_SESSIONS_REVALIDATION_POLICY = {
  revalidateOnMount: true,
  revalidateOnFocus: true,
  revalidateOnReconnect: true,
  refreshInterval: 0,
  dedupingInterval: 5_000,
} as const;

export const GROUP_SESSIONS_MAX_ERROR_RETRIES = 8;
const GROUP_SESSIONS_RETRY_BASE_MS = 1_000;
const GROUP_SESSIONS_RETRY_MAX_MS = 30_000;

/** SWR retry delay: 1s, 2s, 4s... capped at 30s. */
export function groupSessionsErrorRetryDelay(retryCount: number): number {
  const exponent = Math.max(0, Math.trunc(retryCount) - 1);
  return Math.min(GROUP_SESSIONS_RETRY_BASE_MS * 2 ** exponent, GROUP_SESSIONS_RETRY_MAX_MS);
}

/** Request one shared revalidation, e.g. after a successful booking. */
export function revalidateGroupSessionsFeed(
  locale: GroupSessionLocale,
  mutate: (key: string) => Promise<unknown>,
): Promise<unknown> {
  return mutate(groupSessionsFeedKey(locale));
}

export interface GroupSessionsFeedPayload {
  sessions: GroupSession[];
}

export interface GroupSessionsFeedView {
  sessions: GroupSession[];
  status: "ready" | "loading" | "error";
}

/** Existing SWR data wins over a refresh error, preserving the last good view. */
export function getGroupSessionsFeedView(
  data: GroupSessionsFeedPayload | undefined,
  error: unknown,
): GroupSessionsFeedView {
  if (data) return { sessions: data.sessions, status: "ready" };
  if (error) return { sessions: [], status: "error" };
  return { sessions: [], status: "loading" };
}
