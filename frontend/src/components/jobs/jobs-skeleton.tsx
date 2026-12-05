export function JobsSkeleton() {
  return (
    <div role="status" aria-label="Loading jobs" className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-32 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-slate-200" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="h-40 animate-pulse rounded-lg border border-border bg-white"
          />
        ))}
      </div>
      <span className="sr-only">Loading jobs</span>
    </div>
  );
}
