# Wenaya shop brand refinement

## Design system audit

The locale layouts, global theme, navigation, footer, contact UI, homepage sections, shop and corporate pages establish the shared visual system. The shop uses the existing brand rather than introducing a second palette.

| Existing element | Project source and shop application |
| --- | --- |
| Deep navy `#0B1220` | Global foreground and dark section surface. Used for the hero scrim, navigation glass, and toolbar text. |
| Turquoise `#159AA9` | Existing motion and interactive accent in `HowItWorks`, the footer and contact UI. Promoted to a Tailwind token for the shop glass and focus rings. |
| Bronze `#B88A5A` | Existing CTA and secondary accent, including navigation booking. Used for the hero CTA and second headline line. |
| Warm sand `#F2EFE9`, ivory `#FAF8F4`, graphite `#2B2F36` | Base surface, light content surface and supporting text. Used in the catalogue, text and transition. |
| Manrope, Inter, JetBrains Mono | Existing display, interface and monospace families. Same font families served as local Latin WOFF2 files. |
| Glass navigation and radius | Existing floating rounded-full navigation, pill CTAs and rounded interface panels. Preserved on the shop and echoed in the toolbar. |
| Gradients and motion | Existing navy gradients with turquoise and bronze in the footer and editorial sections. GSAP controls the hero entrance and scroll handoff, while existing Framer Motion controls press feedback and grid rearrangement. |
| Brand assets | Navigation continues to use `public/images/logo-full.png`. Catalogue media continues to come from the public product API. |

## Film

The footage is a new edit of licensed underwater algae by Ahmed and ink in water by Engin Akyurt. The grade maps source luminance through separate RGB curves into a navy-to-teal range. The edit reframes and reverses the horizontal ink composition, retimes both clips and joins them with two 18-frame dissolves. The closing dissolve returns to the opening shot. The revised files have distinct names. The previous `collection.webm`, `collection.mp4` and `poster.webp` are retained byte-for-byte.

- [Underwater algae by Ahmed](https://www.pexels.com/video/green-algae-in-the-water-with-green-plants-26891700/)
- [Ink in water by Engin Akyurt](https://www.pexels.com/video/slow-motion-of-a-ink-in-water-6071223/)
- [Pexels commercial-use and editing terms](https://www.pexels.com/license/)

The 14.96-second loop is silent and uses 1280×720 at 24 fps. FFmpeg encodes VP9 WebM at CRF 33, H.264 MP4 at CRF 24 with fast start, and a matching WebP opening poster at quality 78. The translucent treatment and editorial scrim are browser presentation layers. The teal grade is baked into the assets.

## Build and font provenance

The default Turbopack build previously attempted HTTPS downloads for the three existing Google Fonts during compilation. This network dependency is removed by using `next/font/local` with the Google Fonts Latin WOFF2 subsets. SIL Open Font License texts accompany the binaries. The site's existing build-time content fetches are separate and still need API connectivity where applicable.

- [Manrope upstream](https://github.com/google/fonts/tree/main/ofl/manrope)
- [Inter upstream](https://github.com/google/fonts/tree/main/ofl/inter)
- [JetBrains Mono upstream](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono)

## Implementation files

- `src/components/produits/ShopCollectionHero.tsx`, `src/components/Nav.tsx`, `src/app/globals.css`
- `src/components/produits/ProductsGrid.tsx`, `src/components/produits/ActiveFilters.tsx`, `src/i18n/{en,fr}.ts`
- `src/lib/products/hero-playback.ts`, `tests/shop-hero-playback.test.mjs`
- `src/app/fonts.ts`, `src/app/fonts/*`, locale root layouts and `src/app/global-not-found.tsx`
- `public/videos/shop-hero/wenaya-teal.{webm,mp4,webp}`

## Local production-build measurements

Chrome ran three samples per cache and viewport combination. Desktop used 1440×900. Mobile used 390×844 and simulated 4G at 4 Mbit/s with 80 ms latency. The earlier comparison is a single recorded run per viewport, so the differences are directional.

| View | Previous LCP | Current cold median | Current warm median | Current load CLS |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 832 ms | 384 ms | 260 ms | 0.0022 |
| Mobile 4G | 600 ms | 764 ms | 296 ms | 0 |

The WebM payload is 1,291,074 bytes, down 23% from 1,685,057 bytes. Chrome still requested the full video body on these warm measurements. The MP4 is 2,540,483 bytes and the opening poster is 25,736 bytes, up from 22,976 bytes. Product filtering can rearrange the grid as the backend returns matching results. The load CLS above excludes those filter interactions.

The verified live catalogue contains three products. Newest remains the only sort until the API supplies verified review aggregates. The default Turbopack build passed with network access for the existing API prerender requests. A sandboxed run compiled with the local fonts and then failed when the production product API was inaccessible to prerender workers.
