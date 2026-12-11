import { getApiBaseUrl } from "@/lib/api-base";
import { requireApiUrl } from "@/lib/env-url";

/** Server-only override for public product reads. No request-time fallback. */
export function getProductApiBaseUrl(): string {
  if (!process.env.PRODUCT_API_BASE_URL?.trim()) return getApiBaseUrl();

  const url = new URL(requireApiUrl("PRODUCT_API_BASE_URL"));
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error("PRODUCT_API_BASE_URL must be an HTTP(S) base URL without credentials, query, or fragment");
  }
  return url.href.replace(/\/+$/, "");
}

export function canSubmitProductPurchases(): boolean {
  try {
    return new URL(getProductApiBaseUrl()).href === new URL(getApiBaseUrl()).href;
  } catch {
    return false;
  }
}
