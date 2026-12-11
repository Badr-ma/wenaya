export default function ProductDetailSkeleton() {
  return (
    <section aria-busy="true" className="min-h-screen bg-[#F2EFE9] px-4 pb-28 pt-24 sm:px-8 sm:pt-28">
      <div aria-hidden="true" className="mx-auto max-w-[72rem] motion-safe:animate-pulse">
        <div className="mb-4 flex h-11 items-center sm:mb-6"><div className="h-4 w-28 rounded bg-[#e6ddcf]" /></div>
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] lg:gap-[clamp(2rem,6vw,5rem)]">
          <div className="aspect-[5/7] bg-[#ebe1d2]" />
          <div className="space-y-5 rounded-[1.6rem] border border-[#dcd2c3] bg-[#faf7f1] p-5 sm:p-7 lg:p-9">
            <div className="h-12 w-4/5 rounded bg-[#ebe1d2]" />
            <div className="h-5 w-3/4 rounded bg-[#ebe1d2]" />
            <div className="h-9 w-28 rounded bg-[#ebe1d2]" />
            <div className="h-12 rounded-full bg-[#ebe1d2]" />
          </div>
        </div>
      </div>
    </section>
  );
}
