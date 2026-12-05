export function JobStatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={
        active
          ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/15"
          : "inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/15"
      }
    >
      <span
        aria-hidden="true"
        className={
          active ? "size-1.5 rounded-full bg-emerald-500" : "size-1.5 rounded-full bg-slate-400"
        }
      />
      {active ? "Active" : "Inactive"}
    </span>
  );
}
