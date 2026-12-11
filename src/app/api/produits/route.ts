import { fetchPublicProducts } from "@/lib/products/api-adapter";
import { cataloguePage } from "@/lib/products/catalogue";

export const runtime = "nodejs";

export async function GET(request: Request): Promise<Response> {
  try {
    return Response.json(cataloguePage(await fetchPublicProducts(), new URL(request.url).searchParams));
  } catch (error) {
    console.error("[api/produits] failed to load products", error);
    return Response.json(
      { error: "CATALOGUE_UNAVAILABLE" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
