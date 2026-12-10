"use client";

import { useCallback } from "react";
import useSWR from "swr";
import type { GroupSession, GroupSessionLocale } from "@/lib/group-sessions";
import { fetchClientFeedPayload } from "@/lib/client-feed-recovery";
import {
  getGroupSessionsFeedView,
  groupSessionsErrorRetryDelay,
  groupSessionsFeedKey,
  GROUP_SESSIONS_MAX_ERROR_RETRIES,
  GROUP_SESSIONS_REVALIDATION_POLICY,
  type GroupSessionsFeedPayload,
} from "@/lib/group-sessions-feed-state";

function isGroupSessionsPayload(value: unknown): value is GroupSessionsFeedPayload {
  return (
    !!value &&
    typeof value === "object" &&
    Array.isArray((value as { sessions?: unknown }).sessions)
  );
}

async function fetchGroupSessionsFeed(key: string): Promise<GroupSessionsFeedPayload> {
  return fetchClientFeedPayload(key, isGroupSessionsPayload);
}

export type GroupSessionsFeedStatus = "ready" | "loading" | "error";

/**
 * Shared SWR feed for the homepage, clinic, listing, and detail surfaces.
 * Server-provided data is the first-render fallback; revalidation is event-led
 * (mount, focus, reconnect, or explicit mutate), never periodic polling.
 */
export function useLiveGroupSessions(
  initialSessions: GroupSession[],
  locale: GroupSessionLocale,
  initialLoadError = false,
  enabled = true,
): {
  sessions: GroupSession[];
  status: GroupSessionsFeedStatus;
  refresh: () => Promise<void>;
} {
  const key = enabled ? groupSessionsFeedKey(locale) : null;
  const { data, error, mutate } = useSWR<GroupSessionsFeedPayload>(key, fetchGroupSessionsFeed, {
    ...GROUP_SESSIONS_REVALIDATION_POLICY,
    fallbackData: initialLoadError ? undefined : { sessions: initialSessions },
    errorRetryCount: GROUP_SESSIONS_MAX_ERROR_RETRIES,
    onErrorRetry: (_error, _key, _config, revalidate, { retryCount }) => {
      if (retryCount >= GROUP_SESSIONS_MAX_ERROR_RETRIES || typeof window === "undefined") return;
      const delay = groupSessionsErrorRetryDelay(retryCount);
      window.setTimeout(() => {
        // A hidden/offline browser will revalidate on its focus/reconnect event.
        if (document.visibilityState === "visible" && navigator.onLine) {
          void revalidate({ retryCount });
        }
      }, delay);
    },
  });

  const refresh = useCallback(async () => {
    if (enabled) await mutate();
  }, [enabled, mutate]);
  const view = getGroupSessionsFeedView(data, error);

  return { ...view, refresh };
}
