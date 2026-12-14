import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import terms from "@/content/terms-of-sale.json";
import { h, type HrefLocale } from "@/lib/href";
import { languageAlternates } from "@/lib/hreflang";
import { SITE_URL } from "@/lib/site-config";

const law = "https://adala.justice.gov.ma/api/uploads/2024/03/01/protection%20de%20consommateur-1709283839988.pdf#page=15";

export function salesTermsMetadata(locale: HrefLocale): Metadata {
  const copy = terms[locale];
  return {
    title: { absolute: copy.title + " — Wenaya" },
    description: copy.intro,
    robots: { index: false, follow: true },
    alternates: {
      canonical: SITE_URL + h(locale, "/terms-of-sale"),
      languages: languageAlternates("/terms-of-sale"),
    },
  };
}

export default function SalesTermsPage({ locale }: { locale: HrefLocale }) {
  const copy = terms[locale];
  return (
    <>
      <main className="bg-[#F2EFE9] px-6 pb-20 pt-32 text-[#0B1220]">
        <article className="mx-auto max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-[#76502c]">{copy.notice}</p>
          <h1 className="heading-serif text-4xl leading-tight sm:text-5xl">{copy.title}</h1>
          <p className="mt-6 text-lg leading-relaxed">{copy.intro}</p>
          <div className="mt-10 divide-y divide-[#0B1220]/15 border-y border-[#0B1220]/15">
            {copy.sections.map(([heading, ...paragraphs]) => (
              <section key={heading} className="py-7">
                <h2 className="font-heading text-xl font-semibold">{heading}</h2>
                {paragraphs.map(text => <p key={text} className="mt-3 leading-7 text-[#303a48]">{text}</p>)}
              </section>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start gap-3 text-sm">
            <p>{copy.contact} · <a className="underline underline-offset-4" href="mailto:contact@wenaya.com">contact@wenaya.com</a></p>
            <a href={law} className="underline underline-offset-4">{copy.law}</a>
            <Link href={h(locale, "/privacy-policy")} className="underline underline-offset-4">{copy.privacy}</Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
