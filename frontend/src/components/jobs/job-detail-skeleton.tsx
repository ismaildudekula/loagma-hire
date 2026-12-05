export function JobDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading job details" className="space-y-6">
      <div className="space-y-3">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
        <div className="h-8 w-64 max-w-full animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
      </div>
      <div className="h-36 animate-pulse rounded-lg border border-border bg-white" />
      <div className="h-72 animate-pulse rounded-lg border border-border bg-white" />
      <span className="sr-only">Loading job details</span>
    </div>
  );
}
