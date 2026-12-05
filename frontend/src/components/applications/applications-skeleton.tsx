export function ApplicationsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading applications"
      className="space-y-6"
    >
      <div className="space-y-2">
        <div className="h-7 w-44 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-slate-200" />
      </div>
      <div className="h-40 animate-pulse rounded-lg border border-border bg-white" />
      <div className="hidden overflow-hidden rounded-lg border border-border bg-white md:block">
        <div className="h-11 animate-pulse border-b border-border bg-slate-50" />
        <div className="divide-y divide-slate-100">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex h-[68px] items-center gap-5 px-5">
              <div className="size-8 animate-pulse rounded-full bg-slate-200" />
              <div className="h-4 w-1/4 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-1/5 animate-pulse rounded bg-slate-200" />
              <div className="h-5 w-20 animate-pulse rounded-full bg-slate-200" />
              <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3 md:hidden">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="h-36 animate-pulse rounded-lg border border-border bg-white"
          />
        ))}
      </div>
      <span className="sr-only">Loading applications</span>
    </div>
  );
}
