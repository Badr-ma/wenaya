export default function SkeletonCard() {
  return (
    <div aria-hidden="true" className="pointer-events-none motion-safe:animate-pulse">
      <div className="aspect-[5/7] bg-[#ebe1d2]" />
      <div className="space-y-3 pt-4">
        <div className="h-6 w-4/5 rounded bg-[#ebe1d2]" />
        <div className="h-4 w-2/3 rounded bg-[#ebe1d2]" />
        <div className="h-8 pt-2">
          <div className="h-4 w-16 rounded bg-[#ebe1d2]" />
        </div>
      </div>
    </div>
  );
}
