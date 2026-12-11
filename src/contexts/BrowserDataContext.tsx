"use client";

import { type ReactNode, createContext, useContext, useEffect, useRef, useState } from "react";
import useSWR, { SWRConfig, type SWRConfiguration, useSWRConfig } from "swr";
import {
  ApiReadError, createBrowserCache, isPatientDataKey, patientDataKey, patientDataPrefix,
  patientSessionKey, PATIENT_SESSION_CHANGED, publicReadPolicy, retryDelay,
} from "@/lib/browser-data";
import { getCurrentPatient } from "@/lib/patient-auth-client";

const swrConfig: SWRConfiguration = {
  ...publicReadPolicy,
  provider: createBrowserCache,
  onErrorRetry: (error, _key, _config, revalidate, options) => {
    const delay = retryDelay(error, options.retryCount);
    if (delay === null) return;
    window.setTimeout(() => {
      if (navigator.onLine && document.visibilityState === "visible") void revalidate(options);
    }, delay);
  },
};

async function readIdentity(): Promise<{ authenticated: boolean; userId: string | number | null }> {
  const result = await getCurrentPatient();
  if (result.success) return { authenticated: true, userId: result.user?.id ?? null };
  if (result.type === "unauthenticated") return { authenticated: false, userId: null };
  throw new ApiReadError(result.type === "timeout" ? 504 : 502);
}

type SessionScope = {
  status: "checking" | "authenticated" | "anonymous" | "unavailable";
  epoch: number;
  userId: string | number | null;
};
const PatientCacheContext = createContext<SessionScope>({ status: "checking", epoch: 0, userId: null });

function PatientCacheBoundary({ children }: { children: ReactNode }) {
  const { mutate } = useSWRConfig();
  const [epoch, setEpoch] = useState(0);
  const { data, error, mutate: refreshIdentity } = useSWR(patientSessionKey(epoch), readIdentity);
  const userId = data?.userId ?? null;
  const status = data ? data.authenticated ? "authenticated" : "anonymous" : error ? "unavailable" : "checking";
  const lastScope = useRef<string | undefined>(undefined);
  const prefix = patientDataPrefix(epoch, userId);

  useEffect(() => {
    if (status === "checking" || status === "unavailable") return;
    if (lastScope.current === prefix) return;
    lastScope.current = prefix;
    void mutate((key) => isPatientDataKey(key) && !key.startsWith(prefix), undefined, { revalidate: false });
  }, [mutate, prefix, status]);

  useEffect(() => {
    const rotate = () => {
      void mutate((key) => key === patientSessionKey(epoch) || isPatientDataKey(key), undefined, { revalidate: false });
      setEpoch((value) => value + 1);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === PATIENT_SESSION_CHANGED) rotate();
    };
    window.addEventListener(PATIENT_SESSION_CHANGED, rotate);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PATIENT_SESSION_CHANGED, rotate);
      window.removeEventListener("storage", onStorage);
    };
  }, [epoch, mutate]);

  return (
    <PatientCacheContext.Provider value={{ status, epoch, userId }}>
      <SWRConfig value={{ onError: (error, key) => {
        if (isPatientDataKey(key) && error instanceof ApiReadError && error.status === 401) {
          void refreshIdentity().catch(() => undefined);
        }
      } }}>
        {children}
      </SWRConfig>
    </PatientCacheContext.Provider>
  );
}

export function BrowserDataProvider({ children }: { children: ReactNode }) {
  return <SWRConfig value={swrConfig}><PatientCacheBoundary>{children}</PatientCacheBoundary></SWRConfig>;
}

export function usePatientSession() {
  return useContext(PatientCacheContext);
}

export function usePatientRead<T>(
  endpoint: string | null,
  fetcher: (url: string) => Promise<T>,
  options?: SWRConfiguration<T, ApiReadError> & { company?: string; allowAnonymous?: boolean },
) {
  const { status, epoch, userId } = usePatientSession();
  const { company = "1", allowAnonymous = false, ...config } = options ?? {};
  const enabled = endpoint && ((status === "authenticated" && userId !== null) ||
    (allowAnonymous && status === "anonymous"));
  return useSWR<T, ApiReadError>(
    enabled ? patientDataKey(epoch, userId, company, endpoint) : null,
    () => fetcher(endpoint!),
    config,
  );
}
