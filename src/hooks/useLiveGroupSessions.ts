"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import type { GroupSession, GroupSessionLocale } from "@/lib/group-sessions";
import { fetchClientFeedPayload } from "@/lib/client-feed-recovery";
import {
  createGroupSessionsFeedState,
  groupSessionsFeedReducer,
  GROUP_SESSIONS_CLIENT_REFRESH_MS,
} from "@/lib/group-sessions-feed-state";

interface GroupSessionsPayload {
  sessions: GroupSession[];
}

function isGroupSessionsPayload(value: unknown): value is GroupSessionsPayload {
  return (
    !!value &&
    typeof value === "object" &&
    Array.isArray((value as { sessions?: unknown }).sessions)
  );
}

export type GroupSessionsFeedStatus = "ready" | "loading" | "error";

/** Refresh the shared public feed without discarding the last valid snapshot on errors. */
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
  const [feed, dispatch] = useReducer(
    groupSessionsFeedReducer,
    { sessions: initialSessions, initialLoadError },
    ({ sessions, initialLoadError: hasError }) => createGroupSessionsFeedState(sessions, hasError),
  );
  const inFlightRef = useRef(false);
  const requestIdRef = useRef(0);
  const controllerRef = useRef<AbortController | null>(null);

  const refresh = useCallback(async () => {
    if (!enabled || document.visibilityState === "hidden" || inFlightRef.current) return;

    inFlightRef.current = true;
    const requestId = ++requestIdRef.current;
    const controller = new AbortController();
    controllerRef.current = controller;
    dispatch({ type: "refresh-started" });

    try {
      const payload = await fetchClientFeedPayload(
        `/api/seance-de-groupe?locale=${locale}`,
        isGroupSessionsPayload,
        controller.signal,
      );
      if (requestId === requestIdRef.current) {
        dispatch({ type: "refresh-succeeded", sessions: payload.sessions });
      }
    } catch {
      // Keep the last successful data visible while the backend is unavailable.
      if (requestId === requestIdRef.current && !controller.signal.aborted) {
        dispatch({ type: "refresh-failed" });
      }
    } finally {
      if (requestId === requestIdRef.current) {
        controllerRef.current = null;
        inFlightRef.current = false;
      }
    }
  }, [enabled, locale]);

  useEffect(() => {
    if (!enabled) return;
    let interval: number | undefined;

    const stopPolling = () => {
      if (interval !== undefined) {
        window.clearInterval(interval);
        interval = undefined;
      }
      if (controllerRef.current) {
        requestIdRef.current += 1;
        controllerRef.current.abort();
        controllerRef.current = null;
        inFlightRef.current = false;
      }
    };

    const startPolling = () => {
      if (document.visibilityState !== "visible") return;
      if (interval === undefined) {
        interval = window.setInterval(() => void refresh(), GROUP_SESSIONS_CLIENT_REFRESH_MS);
      }
      void refresh();
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") startPolling();
      else stopPolling();
    };

    document.addEventListener("visibilitychange", refreshWhenVisible);
    window.addEventListener("pageshow", refreshWhenVisible);
    startPolling();

    return () => {
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      window.removeEventListener("pageshow", refreshWhenVisible);
      stopPolling();
      requestIdRef.current += 1;
    };
  }, [enabled, refresh]);

  return { sessions: feed.sessions, status: feed.status, refresh };
}
