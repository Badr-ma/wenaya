/**
 * CheckoutView — shared checkout content for the FR and EN /checkout routes.
 * Cash orders complete here. Card orders redirect to the backend for confirmation.
 */
"use client";

import { httpRequest } from "@/lib/http-request";

import { openCheckout } from "@/lib/online-checkout";
import { useEffect, useRef, useState, type InputHTMLAttributes } from "react";
import { usePatientRead, usePatientSession } from "@/contexts/BrowserDataContext";
import { ApiReadError, readApiJson } from "@/lib/browser-data";
import Link from "next/link";
import ShopImage from "@/components/shop/ShopImage";
import { useLocale } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { h } from "@/lib/href";
import { formatNumber } from "@/lib/format";

type PatientAddress = {
  id: number | string;
  name?: string | null;
  address_street_1?: string | null;
  address_street_2?: string | null;
  city?: string | null;
  zip?: string | null;
  phone?: string | null;
  type?: string | null;
};

type AddressFormState = "hidden" | "open" | "saving";

const EMPTY_ADDRESS_FORM = {
  name: "",
  address_line_1: "",
  address_line_2: "",
  zip_code: "",
  city: "",
  phone: "",
};

function CheckoutField({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="block text-sm font-medium text-[#0B1220]">{label}</span>
      <input {...props} className="min-h-11 w-full rounded-lg border border-[#b9aa98] bg-[#fffdf8] px-3 py-2.5 text-base text-[#0B1220] shadow-[0_1px_1px_#0b122008] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#765536]" />
    </label>
  );
}

export default function CheckoutView({ purchasesEnabled }: { purchasesEnabled: boolean }) {
  const { t, locale } = useLocale();
  const { items, totalItems, subtotal, clearCart, isEmpty, hydrated } = useCart();
  const itemWord = locale === "fr" ? "article" : "item";
  const itemWords = locale === "fr" ? "articles" : "items";

  const [addressChoice, setSelectedAddressId] = useState<string | number | null>(null);
  const [addressFormState, setAddressFormState] = useState<AddressFormState>("hidden");
  const [addressForm, setAddressForm] = useState({ ...EMPTY_ADDRESS_FORM });
  const [addressError, setAddressError] = useState<string | null>(null);
  const addressErrorRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (addressError) addressErrorRef.current?.focus();
  }, [addressError]);

  const [card, setCard] = useState(false);
  const checkoutKey = useRef("");
  const [orderState, setOrderState] = useState<"idle" | "submitting" | "success" | "error" | "unknown">("idle");
  const submissionLocked = useRef(false);
  const [invoiceNumber, setInvoiceNumber] = useState<string | null>(null);

  // ── Guest checkout form ──
  const [guestForm, setGuestForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [guestAddress, setGuestAddress] = useState({ ...EMPTY_ADDRESS_FORM });

  const { status } = usePatientSession();
  const { data: savedAddresses, error: addressReadError, isLoading: addressesLoading, mutate: refreshAddresses } = usePatientRead(
    hydrated && !isEmpty ? "/api/patient/addresses" : null,
    async (url) => {
      const body = await readApiJson(url) as { error?: boolean; data?: PatientAddress[] } | null;
      if (body?.error || !Array.isArray(body?.data)) throw new ApiReadError(422, "Invalid addresses response");
      return body.data;
    },
  );
  const addressSessionExpired = addressReadError?.status === 401 || addressReadError?.status === 403;
  const authState = status === "checking" ? "checking" : status === "authenticated" && !addressSessionExpired ? "ready" : "unauthenticated";
  const addresses = addressSessionExpired ? [] : savedAddresses ?? [];
  const selectedAddressId = addresses.find((address) => address.id === addressChoice)?.id ?? addresses[0]?.id ?? null;

  // ── Inline add-address form ──
  const handleAddressFormChange = (field: keyof typeof EMPTY_ADDRESS_FORM, value: string) => {
    setAddressForm((previous) => ({ ...previous, [field]: value }));
  };

  const saveAddress = async () => {
    if (addressFormState === "saving") return;

    setAddressError(null);
    const requiredFields: (keyof typeof EMPTY_ADDRESS_FORM)[] = ["address_line_1", "zip_code", "city"];
    const missing = requiredFields.some(
      (field) => addressForm[field].trim().length === 0
    );

    if (missing || addressForm.address_line_1.trim().length < 5) {
      setAddressError(t("checkout.addressInvalid"));
      return;
    }

    setAddressFormState("saving");

    try {
      const res = await httpRequest("/api/patient/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          address_line_1: addressForm.address_line_1.trim(),
          address_line_2: addressForm.address_line_2.trim(),
          zip_code: addressForm.zip_code.trim(),
          city: addressForm.city.trim(),
          name: addressForm.name.trim() || null,
          phone: addressForm.phone.trim() || null,
          type: "home",
        }),
      });
      const json = (await res.json()) as { error?: boolean; data?: PatientAddress | null };

      if (!res.ok || json.error || !json.data) {
        setAddressError(t("checkout.addressSaveError"));
        setAddressFormState("open");
        return;
      }

      const created = json.data;
      void refreshAddresses((previous) => [...(previous ?? []).filter((address) => address.id !== created.id), created], { revalidate: true }).catch(() => undefined);
      setSelectedAddressId(created.id);
      setAddressForm({ ...EMPTY_ADDRESS_FORM });
      setAddressFormState("hidden");
    } catch {
      setAddressError(t("checkout.addressSaveError"));
      setAddressFormState("open");
    }
  };

  // ── Submit the order ──
  const placeOrder = async () => {
    if (!purchasesEnabled || submissionLocked.current || !hydrated || isEmpty || authState === "checking") return;

    let body: Record<string, unknown>;

    if (authState === "ready") {
      if (!selectedAddressId) {
        setAddressError(t("checkout.needAddress"));
        return;
      }
      body = {
        items: items.map((item) => ({
          slug: item.productSlug,
          quantity: item.quantity,
        })),
        address_id: selectedAddressId,
        payment_method: "COD",
      };
    } else {
      const name = guestForm.name.trim();
      const phone = guestForm.phone.trim();
      const addressLine1 = guestAddress.address_line_1.trim();
      const zip = guestAddress.zip_code.trim();
      const city = guestAddress.city.trim();

      if (!name || !phone || addressLine1.length < 5 || !zip || !city) {
        setAddressError(t("checkout.guestInfoInvalid"));
        return;
      }

      body = {
        items: items.map((item) => ({
          slug: item.productSlug,
          quantity: item.quantity,
        })),
        payment_method: "COD",
        guest: {
          name,
          phone,
          email: guestForm.email.trim() || undefined,
        },
        address: {
          address_line_1: addressLine1,
          address_line_2: guestAddress.address_line_2.trim() || undefined,
          zip_code: zip,
          city,
          type: "home",
          name: name || undefined,
          phone: phone || undefined,
        },
      };
    }

    if (card) {
      checkoutKey.current ||= crypto.randomUUID();
      body.payment_method = "CARD";
      body.checkout_key = checkoutKey.current;
    }
    setAddressError(null);
    submissionLocked.current = true;
    setOrderState("submitting");

    try {
      const res = await httpRequest("/api/products/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(body),
      });

      const json = (await res.json()) as {
        error?: boolean;
        message?: string;
        data?: { checkout_url?: string; invoice_number?: string | null } | null;
      };

      if (res.status >= 500 || res.status === 408) {
        setOrderState("unknown");
        return;
      }
      if (!res.ok || json.error) {
        submissionLocked.current = false;
        setOrderState("error");
        return;
      }

      if (card) {
        openCheckout(json.data?.checkout_url);
        return;
      }
      setInvoiceNumber(json.data?.invoice_number ?? null);
      clearCart();
      setOrderState("success");
    } catch {
      setOrderState("unknown");
    }
  };

  // ── Guard rendering ──
  if (!hydrated) {
    return (
      <section className="min-h-screen bg-[#F2EFE9] px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-[68rem]">
          <div className="h-10 w-48 bg-[#0B1220]/[0.04] rounded-lg motion-safe:animate-pulse mb-8" />
        </div>
      </section>
    );
  }

  if (orderState === "success") {
    return (
      <section className="min-h-screen bg-[#F2EFE9] px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
        <div className="max-w-2xl mx-auto text-center py-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="heading-serif text-[clamp(1.6rem,3vw,2.2rem)] text-[#0B1220] mb-3">
            {t("checkout.orderSuccessTitle")}
          </h1>
          <p className="text-sm text-[#2B2F36]/60 leading-[1.8] mb-2">
            {t("checkout.orderSuccessCod")}
          </p>
          {invoiceNumber && (
            <p className="text-sm font-semibold text-[#0B1220] mb-8">
              {t("checkout.orderNumber").replace("{num}", invoiceNumber)}
            </p>
          )}
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            {authState === "ready" && (
              <Link
                href={h(locale, "/compte")}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium bg-[#B88A5A] text-white hover:bg-[#a07a4e] transition-colors"
              >
                {t("produits.detail.viewAccount")}
              </Link>
            )}
            <Link
              href={h(locale, "/produits")}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium border border-[#0B1220]/[0.12] text-[#0B1220] hover:border-[#0B1220]/30 transition-colors"
            >
              {t("panier.continueShopping")}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (isEmpty) {
    return (
      <section className="min-h-screen bg-[#F2EFE9] px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
        <div className="max-w-5xl mx-auto text-center py-20">
          <p className="text-[#2B2F36]/40 text-lg mb-2">{t("panier.empty")}</p>
          <Link
            href={h(locale, "/produits")}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium bg-[#B88A5A] text-white hover:bg-[#a07a4e] transition-colors mt-4"
          >
            {t("panier.continueShopping")}
          </Link>
        </div>
      </section>
    );
  }

  if (authState === "checking") {
    return (
      <section className="min-h-screen bg-[#F2EFE9] px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
        <div className="max-w-5xl mx-auto">
          <div className="h-10 w-48 bg-[#0B1220]/[0.04] rounded-lg motion-safe:animate-pulse mb-8" />
          <div className="h-40 bg-[#0B1220]/[0.03] rounded-xl motion-safe:animate-pulse" />
        </div>
      </section>
    );
  }

  const addressList = addresses.filter(Boolean);

  const isAuthenticated = authState === "ready";

  return (
    <section className="min-h-screen bg-[#F2EFE9] px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
      <div className="max-w-5xl mx-auto">
        <Link
          href={h(locale, "/panier")}
          className="inline-flex items-center gap-1.5 text-sm text-[#2B2F36]/40 hover:text-[#0B1220] transition-colors mb-6"
        >
          ← {t("checkout.back")}
        </Link>

        <h1 className="heading-serif mb-6 border-b border-[#d4c9b9] pb-5 text-[clamp(2.65rem,6vw,4.5rem)] leading-none text-[#0B1220]">
          {t("checkout.heading")}
        </h1>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-7">
          {/* Left: payment + destination */}
          <div className="lg:col-span-3">
            {/* Payment method */}
            <div className="rounded-[1.45rem] border border-[#dcd2c3] bg-[#faf7f1] mb-4 p-5 sm:p-7">
              <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-3">
                {t("checkout.paymentMethod")}
              </h2>
              <label className="flex items-center gap-3 rounded-xl border p-4">
                <input type="radio" name="method" checked={!card} onChange={() => setCard(false)} />
                <span>{t("checkout.codLabel")}<small className="block">{t("checkout.codDescription")}</small></span>
              </label>
              <label className="mt-3 flex items-center gap-3 rounded-xl border p-4">
                <input type="radio" name="method" checked={card} onChange={() => setCard(true)} />
                <span>{locale === "fr" ? "Carte bancaire · Payzone" : "Card payment · Payzone"}</span>
              </label>
            </div>

            {/* Destination address */}
            <div className="rounded-[1.45rem] border border-[#dcd2c3] bg-[#faf7f1] p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-heading font-semibold text-lg text-[#0B1220]">
                  {isAuthenticated ? t("checkout.deliveryAddress") : t("checkout.guestInfo")}
                </h2>
                {isAuthenticated && (
                  <button
                    type="button"
                    onClick={() => {
                      setAddressError(null);
                      setAddressFormState(addressFormState === "hidden" ? "open" : "hidden");
                    }}
                    disabled={addressFormState === "saving"}
                    className="text-xs font-medium text-[#B88A5A] hover:underline disabled:opacity-40"
                  >
                    + {t("checkout.addAddress")}
                  </button>
                )}
              </div>

              {!isAuthenticated && (
                <div className="mb-4 space-y-4">
                  <CheckoutField
                    type="text"
                    value={guestForm.name}
                    onChange={(event) => setGuestForm((previous) => ({ ...previous, name: event.target.value }))}
                    label={t("checkout.guestName")}
                    required
                    autoComplete="name"
                  />
                  <CheckoutField
                    type="tel"
                    value={guestForm.phone}
                    onChange={(event) => setGuestForm((previous) => ({ ...previous, phone: event.target.value }))}
                    label={t("checkout.phone")}
                    required
                    autoComplete="tel"
                  />
                  <CheckoutField
                    type="email"
                    value={guestForm.email}
                    onChange={(event) => setGuestForm((previous) => ({ ...previous, email: event.target.value }))}
                    label={t("checkout.email")}
                    autoComplete="email"
                  />

                  <div className="pt-2">
                    <h3 className="mb-3 text-base font-semibold text-[#0B1220]">
                      {t("checkout.guestAddress")}
                    </h3>
                    <div className="space-y-4">
                      <CheckoutField
                        type="text"
                        value={guestAddress.address_line_1}
                        onChange={(event) =>
                          setGuestAddress((previous) => ({ ...previous, address_line_1: event.target.value }))
                        }
                        label={t("checkout.street1")}
                        required
                        autoComplete="shipping address-line1"
                      />
                      <CheckoutField
                        type="text"
                        value={guestAddress.address_line_2}
                        onChange={(event) =>
                          setGuestAddress((previous) => ({ ...previous, address_line_2: event.target.value }))
                        }
                        label={t("checkout.street2")}
                        autoComplete="shipping address-line2"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <CheckoutField
                          type="text"
                          value={guestAddress.zip_code}
                          onChange={(event) =>
                            setGuestAddress((previous) => ({ ...previous, zip_code: event.target.value }))
                          }
                          label={t("checkout.postalCode")}
                          required
                          autoComplete="shipping postal-code"
                        />
                        <CheckoutField
                          type="text"
                          value={guestAddress.city}
                          onChange={(event) =>
                            setGuestAddress((previous) => ({ ...previous, city: event.target.value }))
                          }
                          label={t("checkout.city")}
                          required
                          autoComplete="shipping address-level2"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {isAuthenticated && (
                <>
                  {addressesLoading ? (
                    <p className="text-sm text-[#2B2F36]/40 py-4">{t("loadingAddresses")}</p>
                  ) : addressList.length === 0 ? (
                <p className="text-sm text-[#2B2F36]/50 py-2">{t("checkout.noAddress")}</p>
              ) : (
                <div className="space-y-3 mb-4">
                  {addressList.map((address) => {
                    const label = [
                      address.address_street_1,
                      address.address_street_2,
                      [address.zip, address.city].filter(Boolean).join(" "),
                    ]
                      .filter(Boolean)
                      .join(", ");
                    return (
                      <label
                        key={address.id}
                        className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                          selectedAddressId === address.id
                            ? "border-[#B88A5A] bg-[#B88A5A]/[0.06]"
                            : "border-[#0B1220]/[0.08] bg-white hover:border-[#0B1220]/20"
                        }`}
                      >
                        <input
                          type="radio"
                          name="shipping-address"
                          checked={selectedAddressId === address.id}
                          onChange={() => setSelectedAddressId(address.id)}
                          className="mt-1 accent-[#B88A5A]"
                          aria-label={t("checkout.deliveryAddress")}
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-[#0B1220]">
                            {address.name || t("checkout.defaultAddress")}
                          </span>
                          <span className="block mt-1 text-xs text-[#2B2F36]/60 leading-[1.7] break-words">
                            {label || "—"}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}

              {/* Inline add-address */}
              {(addressFormState === "open" || addressFormState === "saving") && (
                <div className="rounded-lg border border-[#0B1220]/[0.08] bg-white p-4 sm:p-5 space-y-3 mb-4">
                  <CheckoutField
                    type="text"
                    value={addressForm.name}
                    onChange={(event) => handleAddressFormChange("name", event.target.value)}
                    label={t("checkout.addressName")}
                  />
                  <CheckoutField
                    type="text"
                    value={addressForm.address_line_1}
                    onChange={(event) => handleAddressFormChange("address_line_1", event.target.value)}
                    label={t("checkout.street1")}
                    required
                    autoComplete="shipping address-line1"
                  />
                  <CheckoutField
                    type="text"
                    value={addressForm.address_line_2}
                    onChange={(event) => handleAddressFormChange("address_line_2", event.target.value)}
                    label={t("checkout.street2")}
                    autoComplete="shipping address-line2"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <CheckoutField
                      type="text"
                      value={addressForm.zip_code}
                      onChange={(event) => handleAddressFormChange("zip_code", event.target.value)}
                      label={t("checkout.postalCode")}
                      required
                      autoComplete="shipping postal-code"
                    />
                    <CheckoutField
                      type="text"
                      value={addressForm.city}
                      onChange={(event) => handleAddressFormChange("city", event.target.value)}
                      label={t("checkout.city")}
                      required
                      autoComplete="shipping address-level2"
                    />
                  </div>
                  <CheckoutField
                    type="tel"
                    value={addressForm.phone}
                    onChange={(event) => handleAddressFormChange("phone", event.target.value)}
                    label={t("checkout.phoneDelivery")}
                    autoComplete="shipping tel"
                  />
                  <p className="text-[10px] text-[#2B2F36]/40">{t("checkout.locationNote")}</p>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={saveAddress}
                      disabled={addressFormState === "saving"}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium bg-[#B88A5A] text-white hover:bg-[#a07a4e] disabled:opacity-40 transition-colors"
                    >
                      {addressFormState === "saving" ? t("checkout.saving") : t("checkout.saveAddress")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAddressForm({ ...EMPTY_ADDRESS_FORM });
                        setAddressError(null);
                        setAddressFormState("hidden");
                      }}
                      disabled={addressFormState === "saving"}
                      className="text-sm text-[#2B2F36]/50 hover:text-[#0B1220] transition-colors"
                    >
                      {t("checkout.cancelAdd")}
                    </button>
                  </div>
                </div>
              )}
                </>
              )}

              {addressError && (
                <p ref={addressErrorRef} tabIndex={-1} className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                  {addressError}
                </p>
              )}

            </div>
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-2">
            <div className="rounded-[1.45rem] border border-[#dcd2c3] bg-[#faf7f1] p-5 sm:p-7 lg:sticky lg:top-28">
              <h2 className="heading-serif mb-4 text-2xl text-[#0B1220]">
                {t("checkout.orderSummary")}
              </h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.productSlug} className="flex items-center gap-3">
                    <div className="relative size-14 rounded-lg overflow-hidden bg-[#0B1220]/[0.03] shrink-0">
                      <ShopImage
                        src={item.image}
                        alt=""
                        fill
                        className="object-contain"
                        sizes="56px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#0B1220] truncate">{item.productName}</p>
                      <p className="text-xs text-[#514d47]">×{item.quantity}</p>
                    </div>
                    <p className="text-xs font-semibold text-[#0B1220] tabular-nums">
                      {formatNumber(item.unitPrice * item.quantity, locale)} {item.currency}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#0B1220]/[0.06] pt-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-[#2B2F36]/40">{totalItems} {totalItems === 1 ? itemWord : itemWords}</span>
                  <span className="text-lg font-bold text-[#0B1220]">
                    {formatNumber(subtotal, locale)} {items[0]?.currency || "MAD"}
                  </span>
                </div>
              </div>
              {/* Place order */}
              {!purchasesEnabled && <p className="mt-4 text-sm text-[#514d47]">{t("checkout.readOnlyCatalogue")}</p>}
              <button
                type="button"
                onClick={placeOrder}
                disabled={!purchasesEnabled || orderState === "submitting" || orderState === "unknown"}
                className="inline-flex w-full items-center justify-center px-6 py-4 rounded-full text-sm font-medium bg-[#0B1220] text-white hover:bg-[#393326] disabled:opacity-40 disabled:cursor-not-allowed transition-colors mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A5A] focus-visible:ring-offset-2"
              >
                {orderState === "submitting"
                  ? t("checkout.placingOrder")
                  : t("checkout.placeOrder")}
              </button>

              {(orderState === "error" || orderState === "unknown") && (
                <p
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  role="alert"
                >
                  {t(orderState === "unknown" ? "checkout.orderStatusUnknown" : "checkout.orderError")}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
