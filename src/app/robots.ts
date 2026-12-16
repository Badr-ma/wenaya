import type { MetadataRoute } from "next";
import { SITE_URL, INDEXING_ENABLED } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  if (!INDEXING_ENABLED) return { rules: { userAgent: "*", disallow: "/" } };
  // One wildcard policy keeps Googlebot, Bingbot and OAI-SearchBot on the same rules.
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/login", "/en/login", "/signup", "/en/signup", "/admin", "/en/admin"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
