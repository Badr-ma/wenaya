import Link from "next/link";
import { getGroupSessionLabels, type GroupSessionLocale } from "@/lib/group-sessions";

export default function GroupSessionUnavailable({
  locale,
  retryHref,
  listingHref,
}: {
  locale: GroupSessionLocale;
  retryHref: string;
  listingHref: string;
}): React.JSX.Element {
  const labels = getGroupSessionLabels(locale);

  return (
    <main className="flex min-h-[65vh] items-center bg-[#FAF8F4] px-6 py-16 sm:px-10">
      <div className="mx-auto w-full max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88A5A]">
          {labels.typeGeneric}
        </p>
        <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight text-[#0B1220] sm:text-4xl">
          {labels.unavailableTitle}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#2B2F36]/70">
          {labels.unavailableMessage}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href={retryHref}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#B88A5A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#9A7242]"
          >
            {labels.bookingRetry}
          </a>
          <Link
            href={listingHref}
            className="text-sm font-medium text-[#0B1220] underline decoration-[#B88A5A]/50 underline-offset-4 hover:decoration-[#B88A5A]"
          >
            {labels.back}
          </Link>
        </div>
      </div>
    </main>
  );
}
