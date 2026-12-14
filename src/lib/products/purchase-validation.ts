export function isPositiveQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonBlank(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function optionalText(value: unknown): value is string | undefined {
  return value === undefined || typeof value === "string";
}

const validSlug = /^[\p{L}\p{N}][\p{L}\p{N}_-]*$/u;

export interface CartItem {
  productSlug: string;
  productName: string;
  image: string;
  quantity: number;
  unitPrice: number;
  currency: string;
}

export function readStoredCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const bySlug = new Map<string, CartItem>();
  for (const line of value) {
    if (!isRecord(line)) continue;
    const { productSlug, productName, image, quantity, unitPrice, currency } = line;
    if (typeof productSlug !== "string" || !validSlug.test(productSlug) ||
      typeof productName !== "string" || typeof image !== "string" ||
      !isPositiveQuantity(quantity) || typeof unitPrice !== "number" ||
      !Number.isFinite(unitPrice) || unitPrice < 0 || !nonBlank(currency) ||
      bySlug.has(productSlug)) continue;
    bySlug.set(productSlug, { productSlug, productName, image, quantity, unitPrice, currency });
  }
  return [...bySlug.values()];
}

export function validatePurchase(value: unknown) {
  if (!isRecord(value) || !Array.isArray(value.items) || value.items.length === 0 ||
    (value.payment_method !== undefined && value.payment_method !== "COD" && value.payment_method !== "CARD") ||
    !optionalText(value.notes)) return null;

  const items = [];
  const slugs = new Set<string>();
  for (const item of value.items) {
    if (!isRecord(item) || typeof item.slug !== "string" || !validSlug.test(item.slug) ||
      !isPositiveQuantity(item.quantity) || slugs.has(item.slug)) return null;
    slugs.add(item.slug);
    items.push({ slug: item.slug, quantity: item.quantity });
  }

  const card = value.payment_method === "CARD";
  if (card && (typeof value.checkout_key !== "string" || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value.checkout_key))) return null;
  const common = { items, payment_method: card ? "CARD" : "COD", notes: value.notes,
    ...(card ? { checkout_key: value.checkout_key } : {}) };
  if ("guest" in value || "address" in value) {
    const { guest, address } = value;
    if ("address_id" in value || !isRecord(guest) || !isRecord(address) ||
      !nonBlank(guest.name) || !nonBlank(guest.phone) || !optionalText(guest.email) ||
      !nonBlank(address.address_line_1) || address.address_line_1.trim().length < 5 ||
      !nonBlank(address.zip_code) || !nonBlank(address.city) ||
      !optionalText(address.address_line_2) || !optionalText(address.type) ||
      !optionalText(address.name) || !optionalText(address.phone)) return null;

    return {
      kind: "guest" as const,
      body: {
        ...common,
        guest: { name: guest.name, phone: guest.phone, email: guest.email },
        address: {
          address_line_1: address.address_line_1,
          address_line_2: address.address_line_2,
          zip_code: address.zip_code,
          city: address.city,
          type: address.type,
          name: address.name,
          phone: address.phone,
        },
      },
    };
  }

  if (!isPositiveQuantity(value.address_id) && !nonBlank(value.address_id)) return null;
  return { kind: "authenticated" as const, body: { ...common, address_id: value.address_id } };
}
