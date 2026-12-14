export function openCheckout(value: unknown) {
  if (typeof value !== "string") throw new Error("Payment unavailable");
  const url = new URL(value);
  if (url.protocol !== "https:" || !/\/pay\/[a-f0-9]{64}$/.test(url.pathname) ||
      url.username || url.password || url.search || url.hash) throw new Error("Invalid checkout URL");
  window.location.assign(url.href);
}

export async function startCheckout(kind: "appointment" | "group", id: number) {
  const response = await fetch("/api/payments/checkout", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, id, key: crypto.randomUUID() }),
    credentials: "same-origin", cache: "no-store", redirect: "error",
  });
  if (!response.ok) throw new Error("Payment unavailable");
  openCheckout((await response.json()).url);
}
