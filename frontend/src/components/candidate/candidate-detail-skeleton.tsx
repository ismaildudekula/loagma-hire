export function CandidateDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading candidate profile"
      className="space-y-6"
    >
      <div className="h-4 w-56 animate-pulse rounded bg-slate-200" />
      <div className="h-36 animate-pulse rounded-lg border border-border bg-white" />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-44 animate-pulse rounded-lg border border-border bg-white"
            />
          ))}
        </div>
        <div className="space-y-6">
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-lg border border-border bg-white"
            />
          ))}
        </div>
      </div>
      <span className="sr-only">Loading candidate profile</span>
    </div>
  );
}
