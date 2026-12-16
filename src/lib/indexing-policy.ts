type IndexingEnvironment = Readonly<Record<string, string | undefined>>;

/** Production canonicals alone must never make a development backend indexable. */
export function isIndexingEnabled(env: IndexingEnvironment): boolean {
  if (env.WENAYA_INDEXABLE !== "true" || (env.NODE_ENV && env.NODE_ENV !== "production")) return false;
  if (env.VERCEL_ENV && env.VERCEL_ENV !== "production") return false;
  try {
    const site = new URL(env.NEXT_PUBLIC_SITE_URL || "");
    const api = new URL(env.WENAYA_API_URL || "");
    return ["https://wenaya.com/", "https://www.wenaya.com/"].includes(site.href)
      && api.href === "https://api.wenaya.com/";
  } catch {
    return false;
  }
}
