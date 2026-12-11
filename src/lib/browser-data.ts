import { httpRequest } from "@/lib/http-request";

export class ApiReadError extends Error {
  readonly status: number;

  constructor(status: number, message = "API read failed") {
    super(message);
    this.name = "ApiReadError";
    this.status = status;
  }
}

export async function readApiJson(url: string, init?: RequestInit): Promise<unknown> {
  let response: Response;
  try {
    response = await httpRequest(url, { ...init, cache: "no-store" });
  } catch (error) {
    throw new ApiReadError(0, error instanceof Error ? error.message : "Network unavailable");
  }
  if (!response.ok) throw new ApiReadError(response.status);
  try {
    return await response.json();
  } catch {
    throw new SyntaxError("Invalid JSON response");
  }
}

export function retryDelay(error: unknown, attempt: number): number | null {
  if (!(error instanceof ApiReadError) || attempt < 1 || attempt > 3) return null;
  const { status } = error;
  if (status !== 0 && status !== 408 && status !== 429 && (status < 500 || status > 599)) return null;
  return 1000 * 2 ** (attempt - 1);
}

export const publicReadPolicy = {
  dedupingInterval: 5_000,
  focusThrottleInterval: 15_000,
  refreshInterval: 0,
  revalidateOnFocus: true,
  revalidateOnReconnect: true,
} as const;

export const editingReadPolicy = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
} as const;

export const PATIENT_SESSION_CHANGED = "wenaya:patient-session-changed";

export function patientDataKey(epoch: number, userId: string | number | null, company: string, endpoint: string): string {
  return patientDataPrefix(epoch, userId) + encodeURIComponent(company) + ":" + endpoint;
}

export function patientDataPrefix(epoch: number, userId: string | number | null): string {
  return "patient:" + epoch + ":" + encodeURIComponent(JSON.stringify(userId === null ? null : String(userId))) + ":";
}

export function patientSessionKey(epoch: number): string {
  return "session:" + epoch;
}

export function isPatientDataKey(key: unknown): key is string {
  return typeof key === "string" && key.startsWith("patient:");
}

export function isPatientResourceKey(key: unknown, path: string): boolean {
  if (!isPatientDataKey(key)) return false;
  const endpoint = key.slice(key.indexOf(":/api/") + 1);
  return endpoint === path || endpoint.startsWith(path + "?");
}

export function adminDataKey(scope: string, endpoint: string): string {
  return "admin:" + JSON.stringify([scope, endpoint]);
}

export function createBrowserCache<T>() {
  const publicData = new Map<string, T>();
  const sensitiveData = new Map<string, T>();
  const mapFor = (key: string) =>
    key.startsWith("patient:") || key.startsWith("session:") || key.startsWith("admin:") ? sensitiveData : publicData;
  return {
    get: (key: string) => mapFor(key).get(key),
    set: (key: string, value: T) => { mapFor(key).set(key, value); },
    delete: (key: string) => { mapFor(key).delete(key); },
    *keys() {
      yield* publicData.keys();
      yield* sensitiveData.keys();
    },
  };
}
