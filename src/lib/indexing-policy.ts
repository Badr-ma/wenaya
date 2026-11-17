type IndexingEnvironment = Readonly<Record<string, string | undefined>>;

/** Production canonicals alone must never make a development backend indexable. */
export function isIndexingEnabled(env: IndexingEnvironment): boolean {
  if (env.WENAYA_INDEXABLE === "false") return false;
  if (env.VERCEL_ENV && env.VERCEL_ENV !== "production") return false;
  try {
    const site = new URL(env.NEXT_PUBLIC_SITE_URL || "https://www.wenaya.com");
    const api = new URL(env.WENAYA_API_URL || "");
    return site.protocol === "https:"
      && ["wenaya.com", "www.wenaya.com"].includes(site.hostname)
      && api.protocol === "https:"
      && api.hostname === "api.wenaya.com";
  } catch {
    return false;
  }
}
