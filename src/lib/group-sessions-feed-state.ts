import type { GroupSession } from "./group-sessions";

export const GROUP_SESSIONS_CLIENT_REFRESH_MS = 10_000;

export interface GroupSessionsFeedState {
  sessions: GroupSession[];
  hasValidSnapshot: boolean;
  status: "ready" | "loading" | "error";
}

export type GroupSessionsFeedAction =
  | { type: "refresh-started" }
  | { type: "refresh-succeeded"; sessions: GroupSession[] }
  | { type: "refresh-failed" };

export function createGroupSessionsFeedState(
  sessions: GroupSession[],
  initialLoadError: boolean,
): GroupSessionsFeedState {
  const hasValidSnapshot = !initialLoadError || sessions.length > 0;
  return {
    sessions,
    hasValidSnapshot,
    status: !hasValidSnapshot ? "loading" : "ready",
  };
}

/** A failed refresh keeps the last successful snapshot, including its active IDs. */
export function groupSessionsFeedReducer(
  state: GroupSessionsFeedState,
  action: GroupSessionsFeedAction,
): GroupSessionsFeedState {
  switch (action.type) {
    case "refresh-started":
      return state.hasValidSnapshot ? state : { ...state, status: "loading" };
    case "refresh-succeeded":
      return { sessions: action.sessions, hasValidSnapshot: true, status: "ready" };
    case "refresh-failed":
      return state.hasValidSnapshot ? state : { ...state, status: "error" };
  }
}
