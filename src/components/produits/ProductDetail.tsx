import ShopMotion from "@/components/shop/ShopMotion";
import ShopCartButton from "@/components/shop/ShopCartButton";
import ShopEditorialReveal from "./ShopEditorialReveal";
/**
 * Product Detail — premium, data-driven product page.
 * Server Component compatible — receives all data and translation functions as props.
 * Two-column hero (desktop), stacked (mobile). Commerce-ready architecture.
 * Reuses: ProductCard, ProductRating, EntityTags. No duplicated components.
 */
import Link from "next/link";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import ProductRating from "./ProductRating";
import EntityTags from "./EntityTags";
import CartActions from "./CartActions";
import ProductImageGallery from "./ProductImageGallery";
import { h } from "@/lib/href";

type TFn = (key: string) => string;
type TRawFn = <T>(key: string) => T;

export default function ProductDetail({
  product,
  relatedProducts,
  brandProducts,
  locale,
  t,
  tRaw,
}: {
  product: Product;
  relatedProducts: Product[];
  brandProducts: Product[];
  locale: string;
  t: TFn;
  tRaw: TRawFn;
}): React.JSX.Element {
  const hasRating = product.rating != null && (product.reviewCount ?? 0) > 0;
  const hasPrice = product.price != null;
  const hasAvailability = product.availability != null;
  const hasPurchaseUrl = Boolean(product.purchaseUrl);
  const hasWebsiteUrl = Boolean(product.websiteUrl);
  const hasBrand = Boolean(product.brand);
  const hasGoals = Boolean(product.goals?.length);
  const hasTopics = Boolean(product.topics?.length);
  const hasBenefits = Boolean(product.benefits?.length);
  const hasSpecifications = Boolean(product.specifications && Object.keys(product.specifications).length > 0);
  const hasIngredients = Boolean(product.ingredients?.length);
  const hasRelatedProducts = relatedProducts.length > 0;
  const hasBrandProducts = brandProducts.length > 0;
  const hasReviews = hasRating && (product.reviewCount ?? 0) > 0;
  const hasCommerce = hasPrice || hasAvailability || hasPurchaseUrl || hasWebsiteUrl;

  function safeLabel(path: string, fallback: string): string {
    const value = tRaw<string | undefined>(path);
    return typeof value === "string" ? value : fallback;
  }

  // Build goal tags with translated labels
  const goalTags = hasGoals
    ? product.goals.map((g) => ({
        label: safeLabel(`produits.filters.goalLabels.${g}`, g),
        href: h(locale as "fr" | "en", `/produits?goals=${g}`),
      }))
    : [];

  // Build topic tags with translated labels
  const topicTags = hasTopics
    ? product.topics.map((tp) => ({
        label: safeLabel(`produits.filters.topicLabels.${tp}`, tp),
        href: h(locale as "fr" | "en", `/produits?topics=${tp}`),
      }))
    : [];

  return (
    <ShopMotion>
    <section className="bg-[#F2EFE9] min-h-screen px-4 pb-28 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-[72rem]">
        {/* ── Back link ── */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
        <Link
          href={h(locale as "fr" | "en", "/produits")}
          className="inline-flex min-h-11 items-center text-sm font-medium text-[#654a34] hover:underline"
        >
          <span className="mr-1.5">←</span>
          {t("produits.back")}
        </Link>
        <ShopCartButton />
        </div>

        {/* ══════════════════════════════════════════════
            HERO — Two-column (desktop) / Stacked (mobile)
            ══════════════════════════════════════════════ */}
        <div className="mb-10 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-9 lg:mb-16 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] lg:gap-[clamp(2rem,6vw,5rem)]">
          {/* ── LEFT: Image Gallery ── */}
          <ProductImageGallery
            images={product.images.filter((image, index) => index === 0 || image.verifiedForGallery)}
            alt={product.name}
            locale={locale as "fr" | "en"}
          />

          {/* ── RIGHT: Content + Commerce ── */}
          <div className="min-w-0 md:pt-5 lg:pt-9">
            <h1 className="heading-serif mb-3 break-words text-[clamp(1.9rem,3.45vw,3.1rem)] leading-[1.06] text-[#0B1220]">
              {product.name}
            </h1>

            {/* Brand */}
            {hasBrand && (
              <p className="mb-3 text-xs text-[#685d51]">
                {t("produits.detail.brand")}:{" "}
                <span className="text-[#2B2F36]/60 font-medium">{product.brand}</span>
              </p>
            )}

            {/* Rating */}
            {hasRating && (
              <div
                className="flex items-center gap-1.5 mb-5"
                role="img"
                aria-label={`Note: ${product.rating} sur 5${product.reviewCount != null ? `, ${product.reviewCount} avis` : ""}`}
              >
                <ProductRating rating={product.rating!} size="md" />
                <span className="text-xs text-[#2B2F36]/40">
                  <span className="text-[#2B2F36]/60 font-medium">{product.rating}</span>
                  {product.reviewCount != null && (
                    <>
                      <span className="mx-1">·</span>
                      {product.reviewCount} {t("produits.reviews")}
                    </>
                  )}
                </span>
              </div>
            )}

            {/* Description */}
            {product.description && <ShopEditorialReveal className="mb-6 max-w-[62ch] whitespace-pre-line break-words text-sm leading-[1.8] text-[#403a32] sm:text-base">
              <p>{product.description}</p>
            </ShopEditorialReveal>}

            {/* ── Commerce Area ── */}
            {hasCommerce ? (
              <CartActions
                productSlug={product.slug}
                productName={product.name}
                image={product.thumbnail || product.images?.[0]?.src || ""}
                unitPrice={product.price}
                currency={product.currency}
                availability={product.availability}
                hasPrice={hasPrice}
              />
            ) : (
              /* No commerce data — muted info */
              <p className="text-xs text-[#2B2F36]/25 pt-2">
                {t("produits.detail.noCommerceInfo")}
              </p>
            )}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            GOALS & TOPICS
            ══════════════════════════════════════════════ */}
        {(hasGoals || hasTopics) && (
          <ShopEditorialReveal className="mb-10 grid grid-cols-1 gap-5 border-t border-[#d8cdbf] pt-5 sm:grid-cols-2 sm:gap-10">
            {hasGoals && (
              <EntityTags
                title={t("produits.filters.goals")}
                tags={goalTags}
                variant="goal"
              />
            )}
            {hasTopics && (
              <EntityTags
                title={t("produits.filters.topics")}
                tags={topicTags}
                variant="topic"
              />
            )}
          </ShopEditorialReveal>
        )}

        {/* ══════════════════════════════════════════════
            BENEFITS
            ══════════════════════════════════════════════ */}
        {hasBenefits && (
          <div className="mb-16">
            <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-5">
              {t("produits.detail.benefits")}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.benefits!.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#2B2F36]/60">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B88A5A] shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            SPECIFICATIONS
            ══════════════════════════════════════════════ */}
        {hasSpecifications && (
          <div className="mb-16">
            <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-5">
              {t("produits.detail.specifications")}
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3">
              {Object.entries(product.specifications!).map(([key, value]) => (
                <div key={key} className="flex justify-between items-baseline border-b border-[#0B1220]/[0.04] pb-2">
                  <dt className="text-xs font-mono text-[#2B2F36]/35 uppercase tracking-wider">{key}</dt>
                  <dd className="text-sm text-[#0B1220]/80">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            INGREDIENTS
            ══════════════════════════════════════════════ */}
        {hasIngredients && (
          <ShopEditorialReveal className="mb-12 rounded-[1.6rem] border border-[#dcd2c3] bg-[#faf7f1] p-6 sm:p-9">
            <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-5">
              {t("produits.detail.ingredients")}
            </h2>
            <p className="text-sm text-[#2B2F36]/60 leading-[1.8] max-w-2xl">
              {product.ingredients!.join(" · ")}
            </p>
          </ShopEditorialReveal>
        )}

        {/* ══════════════════════════════════════════════
            REVIEWS (aggregate only — no individual reviews)
            ══════════════════════════════════════════════ */}
        {hasReviews && (
          <div className="mb-16 border-t border-[#0B1220]/[0.06] pt-10">
            <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-5">
              {t("produits.reviews")} ({product.reviewCount})
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-[#0B1220]">{product.rating}</span>
              <ProductRating rating={product.rating!} size="md" />
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            BRAND PRODUCTS (only if data exists)
            ══════════════════════════════════════════════ */}
        {hasBrandProducts && (
          <div className="mb-16 border-t border-[#0B1220]/[0.06] pt-10">
            <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-8">
              {tRaw<(brand: string) => string>("produits.detail.brandProducts")(product.brand!)}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 xl:gap-x-5 gap-y-12">
              {brandProducts.slice(0, 6).map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  locale={locale as "fr" | "en"}
                />
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════
            RELATED PRODUCTS (only if data exists)
            ══════════════════════════════════════════════ */}
        {hasRelatedProducts && (
          <div className="border-t border-[#0B1220]/[0.06] pt-10">
            <h2 className="font-heading font-semibold text-lg text-[#0B1220] mb-8">
              {t("produits.related")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 xl:gap-x-5 gap-y-12">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  locale={locale as "fr" | "en"}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
    </ShopMotion>
  );
}
