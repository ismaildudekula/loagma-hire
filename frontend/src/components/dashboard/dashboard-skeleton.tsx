function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded bg-slate-100 ${className}`}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div aria-label="Loading dashboard" className="space-y-6">
      <MetricCardsSkeleton />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {[0, 1].map((panel) => (
          <div
            key={panel}
            className="min-h-72 rounded-lg border border-border bg-white p-5 sm:p-6"
          >
            <SkeletonBlock className="h-5 w-40" />
            <div className="mt-6 space-y-5">
              {Array.from({ length: 5 }, (_, index) => (
                <div key={index}>
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock className="mt-3 h-2 w-full" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MetricCardsSkeleton() {
  return (
    <div
      aria-label="Loading dashboard metrics"
      className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 xl:grid-cols-4"
    >
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-white p-5"
          >
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="mt-5 h-8 w-20" />
            <SkeletonBlock className="mt-3 h-3 w-36" />
          </div>
        ))}
    </div>
  );
}
