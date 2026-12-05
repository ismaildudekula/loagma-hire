export function JobsEmptyState() {
  return (
    <section
      role="status"
      className="rounded-lg border border-border bg-white px-5 py-12 text-center"
    >
      <h3 className="text-base font-semibold text-slate-900">
        No active jobs yet
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        Active positions will appear here when they are available.
      </p>
    </section>
  );
}
