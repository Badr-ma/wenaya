import type { MetadataRoute } from "next";
import { fetchAllArticles } from "@/lib/blog-articles-api";
import { getLiveSpecialists } from "@/lib/professionals";
import { getSpecialtyOptions } from "@/lib/specialist-filters";
import { getLivePratiquesStrict } from "@/lib/pratiques";
import { getAllTroubleSlugs } from "@/lib/troubles";
import { getAllProgrammeSlugs } from "@/lib/corporate-programmes";
import { getAllGroupSessionSlugs } from "@/lib/group-sessions";
import { getAllCareJourneySlugs } from "@/lib/care-journeys";
import { INDEXING_ENABLED, SITE_URL } from "@/lib/site-config";
import { fetchPublicProducts } from "@/lib/products/api-adapter";
import { languageAlternates } from "@/lib/hreflang";

// Refresh the public catalogues on each request.
export const dynamic = "force-dynamic";

type SitemapEntry = MetadataRoute.Sitemap[number];
type Options = Pick<SitemapEntry, "changeFrequency" | "priority">;

// Next.js inserts both loc text and alternate href attributes verbatim.
// Encode URL characters first, then escape literal ampersands for XML.
function xmlUrl(url: string): string {
  return new URL(url).href.replaceAll("&", "&amp;");
}

function dual(frPath: string, options: Options, enPath?: string): SitemapEntry[] {
  const languages = languageAlternates(frPath, enPath);
  for (const key of Object.keys(languages)) {
    languages[key] = xmlUrl(languages[key]);
  }
  return [languages["fr-MA"], languages["en-MA"]].map((url) => ({
    url,
    alternates: { languages },
    ...options,
  }));
}

async function load<T>(source: string, fetchRows: () => Promise<T[]>): Promise<T[]> {
  try {
    return await fetchRows();
  } catch {
    console.error(`[sitemap] ${source} unavailable`);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!INDEXING_ENABLED) return [];

  // A failed catalogue should only omit its own URLs.
  const [articles, specialists, products, practices, troubles] = await Promise.all([
    load("articles", fetchAllArticles),
    load("specialists", getLiveSpecialists),
    load("products", fetchPublicProducts),
    load("practices", getLivePratiquesStrict),
    load("health needs", getAllTroubleSlugs),
  ]);

  const staticPages: SitemapEntry[] = [
    ...dual("/", { changeFrequency: "weekly", priority: 1.0 }),
    ...dual("/about-us", { changeFrequency: "monthly", priority: 0.9 }),
    ...dual(
      "/clinique/wenaya-casablanca",
      { changeFrequency: "monthly", priority: 0.9 },
      "/en/clinic/wenaya-casablanca"
    ),
    ...dual("/corporate", { changeFrequency: "monthly", priority: 0.9 }),
    ...dual("/corporate/programmes", { changeFrequency: "monthly", priority: 0.8 }),
    ...getAllProgrammeSlugs().flatMap((slug) =>
      dual(`/corporate/programmes/${slug}`, { changeFrequency: "monthly", priority: 0.8 })
    ),
    {
      url: `${SITE_URL}/soins-a-domicile`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...dual("/produits", { changeFrequency: "weekly", priority: 0.9 }),
    ...dual("/pratiques", { changeFrequency: "monthly", priority: 0.8 }),
    ...dual("/parcours-de-soins", { changeFrequency: "monthly", priority: 0.8 }),
    ...dual("/maux-troubles", { changeFrequency: "monthly", priority: 0.8 }, "/en/health-needs"),
    ...dual("/seance-de-groupe", { changeFrequency: "monthly", priority: 0.8 }),
    ...dual("/search/all", { changeFrequency: "weekly", priority: 0.9 }),
    ...dual("/articles", { changeFrequency: "weekly", priority: 0.9 }),
    ...dual("/faq", { changeFrequency: "monthly", priority: 0.7 }),
    ...dual("/contact-us", { changeFrequency: "monthly", priority: 0.8 }),
    ...dual("/privacy-policy", { changeFrequency: "yearly", priority: 0.2 }),
    ...dual("/terms-and-conditions", { changeFrequency: "yearly", priority: 0.2 }),
  ];

  // Both article routes share one French canonical and one publication record.
  const blogEntries = articles.map((article): SitemapEntry => {
    const stamp = article.updatedAt ?? article.createdAt;
    return {
      url: xmlUrl(`${SITE_URL}/articles/${article.slug}`),
      lastModified: stamp && Number.isFinite(Date.parse(stamp)) ? new Date(stamp) : undefined,
      changeFrequency: "monthly",
      priority: 0.8,
    };
  });

  const detail = { changeFrequency: "monthly", priority: 0.7 } as const;
  const entries = [
    ...staticPages,
    ...products.flatMap(({ slug }) =>
      dual(`/produits/${slug}`, { changeFrequency: "weekly", priority: 0.8 })
    ),
    ...blogEntries,
    ...specialists.flatMap(({ slug }) =>
      dual(`/professional/${slug}`, { changeFrequency: "monthly", priority: 0.8 })
    ),
    ...getSpecialtyOptions(specialists).flatMap(({ slug }) =>
      dual(`/search/${slug}`, { changeFrequency: "monthly", priority: 0.8 })
    ),
    ...practices.flatMap(({ slug }) => dual(`/pratiques/${slug}`, detail)),
    ...getAllGroupSessionSlugs().flatMap((slug) => dual(`/seance-de-groupe/${slug}`, detail)),
    ...getAllCareJourneySlugs().flatMap((slug) => dual(`/parcours-de-soins/${slug}`, detail)),
    ...troubles.flatMap((slug) =>
      dual(`/maux-troubles/${slug}`, detail, `/en/health-needs/${slug}`)
    ),
  ];

  return Array.from(new Map(entries.map((entry) => [entry.url, entry])).values());
}
