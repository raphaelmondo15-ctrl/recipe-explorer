export default function Loader() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[2rem] bg-white shadow-[0_18px_35px_rgba(15,23,42,0.08)]"
        >
          <div className="h-72 animate-pulse bg-stone-200" />
          <div className="space-y-4 px-5 py-5">
            <div className="h-3 w-32 animate-pulse rounded bg-stone-200" />
            <div className="h-8 w-full animate-pulse rounded bg-stone-200" />
            <div className="h-4 w-28 animate-pulse rounded bg-stone-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
