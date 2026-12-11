/**
 * Checkout page (EN).
 *
 * Real checkout flow: cash-on-delivery (COD) order with a customer
 * destination address, via the shared CheckoutView component.
 */
import CheckoutView from "@/components/cart/CheckoutView";
import { canSubmitProductPurchases } from "@/lib/products/product-api-base";

export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  return <main><CheckoutView purchasesEnabled={canSubmitProductPurchases()} /></main>;
}
